// System stats in the menubar, replacing iStat Menus: labelled vertical bars
// for CPU, GPU, memory, disk and battery. Clicking shows the details, along with
// this Mac's IP addresses.

import { createLogger } from "./log";
import { run } from "./util";

const logger = createLogger("stats");

// Seconds between updates; also the period CPU usage is averaged over
const INTERVAL_SECONDS = 5;

// How many GPU readings to average, since each is only a snapshot
const GPU_READINGS = 3;

// Disk space changes slowly, and reading it means running a script
const DISK_INTERVAL_SECONDS = 60;

// Any URL that returns the caller's IP address as plain text
const IP_SERVICE = "https://api.ipify.org";
const IP_INTERVAL_SECONDS = 300;
// How long to let the network settle after it changes before looking up the IP
const IP_SETTLE_SECONDS = 2;

// The period the battery's draw is averaged over to estimate the time left, and
// how much of it is needed before there's an estimate
const DRAW_AVERAGE_SECONDS = 600;
const DRAW_MIN_SECONDS = 120;

const ACTIVITY_MONITOR = "com.apple.ActivityMonitor";
const ACTIVITY_MONITOR_TIMEOUT_SECONDS = 5;

// Sizes in points, matched to iStat Menus
const HEIGHT = 22;
const LABEL_WIDTH = 9;
const LABEL_TEXT_SIZE = 8.5;
const LABEL_LINE_HEIGHT = 7;
const LABEL_TOP = -1;
const LABEL_GAP = 3;
const BAR_WIDTH = 9;
const BAR_HEIGHT = 18;
const BAR_RADIUS = 3;
const BAR_MIN_FILL = 2;
const BAR_INSET = 2;
const BAR_OUTLINE_ALPHA = 0.5;
const STAT_WIDTH = LABEL_WIDTH + LABEL_GAP + BAR_WIDTH;
const STAT_GAP = 7;

interface Stat {
	/** Three letters, drawn stacked */
	label: string;
	percent: number;
}

// Decimal, as macOS shows disk sizes
const formatDisk = (bytes: number) => `${(bytes / 1e9).toFixed(1)} GB`;

function wait(seconds: number): Promise<void> {
	return new Promise((resolve) => {
		hs.timer.doAfter(seconds, resolve);
	});
}

// Readings

// Recent readings of how busy the GPU is, as percentages, one per update
let gpuReadings: number[] = [];

// Hammerspoon has no GPU API, so this gets the graphics driver's own figure
// from the IOKit registry. Calling IOKit from a script in Hammerspoon's script
// helper is quicker, but leaks several MB each time.
async function refreshGPU(): Promise<void> {
	const { stdout } = await run("/usr/sbin/ioreg", ["-r", "-d", "1", "-w", "0", "-c", "IOAccelerator"]);
	const match = stdout.match(/"Device Utilization %"=(\d+)/);
	gpuReadings = match ? [...gpuReadings, Number(match[1])].slice(-GPU_READINGS) : [];
}

function gpuPercent(): number | null {
	if (gpuReadings.length === 0) {
		return null;
	}
	return gpuReadings.reduce((sum, reading) => sum + reading, 0) / gpuReadings.length;
}

/**
 * Roughly how hard macOS is working to fit everything in memory, as a
 * percentage: the share that's locked in place or already compressed. This
 * closely tracks the figure iStat Menus shows. Memory used isn't a good guide
 * to running out, since macOS copes well with most of it being in use.
 */
function readMemoryPressure(): number | null {
	const memory = hs.hostinfo.memoryUsage();
	return memory && (100 * (memory.wired + memory.compressed)) / memory.total;
}

interface DiskSpace {
	available: number;
	total: number;
}

// The space macOS can make available when it's needed, which includes files it
// can purge by itself, such as caches and local snapshots. hs.fs.volumes() only
// has the space that's free right now, which makes the disk look much fuller
// than it is. The sizes are returned as strings because numbers from scripts
// are truncated to 32 bits.
//
// This is AppleScript because Hammerspoon's script helper leaks several MB each
// time it runs JavaScript.
const DISK_SCRIPT = `
	use framework "Foundation"
	set keys to {"NSURLVolumeAvailableCapacityForImportantUsageKey", "NSURLVolumeTotalCapacityKey"}
	set rootURL to current application's NSURL's fileURLWithPath:"/"
	set capacities to rootURL's resourceValuesForKeys:keys |error|:(missing value)
	set output to {}
	repeat with k in keys
		set end of output to ((capacities's objectForKey:k)'s stringValue()) as text
	end repeat
	return output
`;

// The latest reading
let disk: DiskSpace | null = null;

async function refreshDisk(): Promise<void> {
	const { success, result, raw } = await hs.osascript.applescript(DISK_SCRIPT);
	const [available, total] = success && Array.isArray(result) ? result.map(Number) : [];
	if (available >= 0 && total > 0) {
		disk = { available, total };
	} else {
		logger.w(`Couldn't read the disk space: ${raw}`);
	}
}

function readBattery() {
	const battery = hs.power.batteryInfo();
	return battery && battery.percentage >= 0 ? battery : null;
}

// The latest reading
let cpuPercent: number | null = null;

// Recent readings of the current drawn from the battery, in mA, one per update
let batteryDraws: number[] = [];

function recordBatteryDraw(): void {
	const battery = readBattery();
	if (battery?.source !== "battery") {
		batteryDraws = [];
	} else if (battery.amperage !== null && battery.amperage < 0) {
		batteryDraws.push(-battery.amperage);
		batteryDraws = batteryDraws.slice(-DRAW_AVERAGE_SECONDS / INTERVAL_SECONDS);
	}
}

/**
 * The minutes of battery left at the recent average draw, or null if there
 * aren't enough readings yet. macOS has its own estimate, but it can be stuck
 * at 20 hours.
 */
function batteryMinutesLeft(capacity: number | null): number | null {
	if (capacity === null || batteryDraws.length < DRAW_MIN_SECONDS / INTERVAL_SECONDS) {
		return null;
	}
	const averageDraw = batteryDraws.reduce((sum, draw) => sum + draw, 0) / batteryDraws.length;
	return (60 * capacity) / averageDraw;
}

function readStats(cpu: HSCPUUsage): Stat[] {
	const gpu = gpuPercent();
	const pressure = readMemoryPressure();
	const battery = readBattery();

	const stats: Stat[] = [{ label: "CPU", percent: cpu.active }];
	if (gpu !== null) {
		stats.push({ label: "GPU", percent: gpu });
	}
	if (pressure !== null) {
		stats.push({ label: "MEM", percent: pressure });
	}
	if (disk) {
		stats.push({ label: "SSD", percent: 100 * (1 - disk.available / disk.total) });
	}
	if (battery) {
		stats.push({ label: "BAT", percent: battery.percentage });
	}
	return stats.map(({ label, percent }) => ({ label, percent: Math.round(percent) }));
}

// The latest public IP address, or null if it's unknown. It's looked up in the
// background so that the menu can open immediately.
let publicIP: string | null = null;
let latestLookup = 0;

async function refreshPublicIP(): Promise<void> {
	const lookup = ++latestLookup;
	let ip: string | null = null;
	try {
		const { status, body } = await hs.http.get(IP_SERVICE);
		ip = status === 200 ? body.trim() : null;
	} catch (err) {
		logger.d(`Couldn't look up the public IP: ${err}`);
	}
	// Ignore the result if the network has changed or another lookup has
	// started since
	if (lookup === latestLookup) {
		publicIP = ip;
	}
}

let settleTimer: HSTimer | null = null;

function onNetworkChanged(): void {
	latestLookup++;
	publicIP = null;
	settleTimer?.stop();
	settleTimer = hs.timer.doAfter(IP_SETTLE_SECONDS, refreshPublicIP);
}

// Drawing

function statElements({ label, percent }: Stat, x: number): HSCanvasElement[] {
	const letters = [...label].map(
		(letter, i): HSCanvasElement => ({
			type: "text",
			text: letter,
			textSize: LABEL_TEXT_SIZE,
			textWeight: "medium",
			textAlignment: "center",
			textLineBreak: "clip",
			// Wider than the column, so that wide letters aren't clipped
			frame: { x: x - 2, y: LABEL_TOP + i * LABEL_LINE_HEIGHT, w: LABEL_WIDTH + 4, h: 12 },
		}),
	);

	const barX = x + LABEL_WIDTH + LABEL_GAP;
	const barY = (HEIGHT - BAR_HEIGHT) / 2;
	const fullHeight = BAR_HEIGHT - 2 * BAR_INSET;
	const fillHeight = Math.max(BAR_MIN_FILL, (fullHeight * Math.min(percent, 100)) / 100);

	return [
		...letters,
		{
			type: "rectangle",
			action: "stroke",
			strokeColor: { white: 0, alpha: BAR_OUTLINE_ALPHA },
			strokeWidth: 1,
			roundedRectRadii: BAR_RADIUS,
			// Strokes are centred on the frame's edge
			frame: { x: barX + 0.5, y: barY + 0.5, w: BAR_WIDTH - 1, h: BAR_HEIGHT - 1 },
		},
		{
			type: "rectangle",
			action: "fill",
			fillColor: { white: 0 },
			roundedRectRadii: Math.min(1.5, fillHeight / 2),
			frame: {
				x: barX + BAR_INSET,
				y: barY + BAR_INSET + fullHeight - fillHeight,
				w: BAR_WIDTH - 2 * BAR_INSET,
				h: fillHeight,
			},
		},
	];
}

/** Draw the stats side by side, as a template image that macOS tints to suit the menubar. */
export function drawStats(stats: Stat[]): HSImage | null {
	const width = stats.length * (STAT_WIDTH + STAT_GAP) - STAT_GAP;
	// Never shown; it's only used to render the image
	const canvas = hs.canvas.create({ x: 0, y: 0, w: width, h: HEIGHT });
	canvas.replaceElements(stats.flatMap((stat, i) => statElements(stat, i * (STAT_WIDTH + STAT_GAP))));
	const image = canvas.imageFromCanvas();
	canvas.destroy();
	if (image) {
		image.template = true;
	}
	return image;
}

// Menubar item

const menubar = hs.menubar.create(false, "stats");
let shown = "";

function show(stats: Stat[]): void {
	const summary = stats.map(({ label, percent }) => `${label} ${percent}%`).join("  ");
	if (summary === shown) {
		return;
	}
	const image = drawStats(stats);
	if (!image) {
		throw new Error("Couldn't draw the stats");
	}
	menubar.setIcon(image);
	menubar.setTooltip(summary);
	shown = summary;
}

// There's no timer: measuring CPU usage takes INTERVAL_SECONDS, which paces
// the loop and means updates can't overlap.
async function refreshForever(): Promise<void> {
	while (true) {
		try {
			const cpu = await hs.hostinfo.cpuUsage(INTERVAL_SECONDS);
			cpuPercent = cpu.active;
			recordBatteryDraw();
			await refreshGPU();
			show(readStats(cpu));
		} catch (err) {
			logger.e(`Couldn't update: ${err}`);
			await wait(INTERVAL_SECONDS);
		}
	}
}

// Activity Monitor

// The tabs' positions, since their names depend on the system language
const ActivityMonitorTab = { cpu: 0, memory: 1 };

function activityMonitorTabs(): HSAXElement[] {
	const app = hs.application.matchingBundleID(ACTIVITY_MONITOR);
	const windows = (app && hs.ax.applicationElement(app)?.children()) ?? [];
	// Only search the toolbars, as the process list can be very long
	const toolbars = windows.flatMap((w) => w.children()).filter((el) => el.role === "AXToolbar");
	const group = toolbars.flatMap((toolbar) => hs.ax.findByRole("AXRadioGroup", toolbar))[0];
	return group?.children() ?? [];
}

async function openActivityMonitor(tab: number): Promise<void> {
	try {
		await hs.application.launchOrFocus(ACTIVITY_MONITOR);
		// Its window takes a moment to appear if it wasn't already open
		const deadline = hs.timer.secondsSinceEpoch() + ACTIVITY_MONITOR_TIMEOUT_SECONDS;
		while (hs.timer.secondsSinceEpoch() < deadline) {
			if (activityMonitorTabs()[tab]?.performAction("AXPress")) {
				return;
			}
			await wait(0.1);
		}
		logger.w("Couldn't find Activity Monitor's tabs");
	} catch (err) {
		logger.e(`Couldn't open Activity Monitor: ${err}`);
	}
}

// Menu

/** A menu line labelled with an SF Symbol, and named in its tooltip. */
function iconItem(symbol: string, name: string, title: string, action?: string, fn?: () => void): HSMenuItem {
	const item: HSMenuItem = { title, tooltip: action ? `${name} (${action})` : name };
	const icon = HSImage.fromSymbol(symbol);
	if (icon) {
		icon.template = true;
		item.icon = icon;
	} else {
		item.title = `${name}: ${title}`;
	}
	if (fn) {
		item.fn = fn;
	} else {
		item.disabled = true;
	}
	return item;
}

const copyable = (symbol: string, name: string, value: string): HSMenuItem =>
	iconItem(symbol, name, value, "click to copy", () => {
		hs.pasteboard.writeString(value);
	});

const activityMonitorItem = (symbol: string, name: string, title: string, tab: number): HSMenuItem =>
	iconItem(symbol, name, title, "open Activity Monitor", () => {
		openActivityMonitor(tab);
	});

const settingsItem = (symbol: string, name: string, title: string, pane: string): HSMenuItem =>
	iconItem(symbol, name, title, "open System Settings", () => {
		if (!hs.urlevent.openURL(`x-apple.systempreferences:${pane}`)) {
			logger.w(`Couldn't open the ${pane} settings`);
		}
	});

function interfaceLabel(name: string, displayName?: string): string {
	return displayName ?? (name.startsWith("utun") ? `VPN (${name})` : name);
}

function interfaceSymbol(name: string, wifi: string[]): string {
	if (name.startsWith("utun")) {
		return "lock.shield";
	}
	return wifi.includes(name) ? "wifi" : "cable.connector";
}

function deviceIPItems(): HSMenuItem[] {
	const labels = new Map(
		hs.network.interfaces().map((i) => [i.name, interfaceLabel(i.name, i.displayName)]),
	);
	const wifi = hs.wifi.interfaces();
	return hs.network
		.addresses()
		.filter(({ family, address }) => family === "ipv4" && !address.startsWith("127."))
		.map((a) =>
			copyable(interfaceSymbol(a.interface, wifi), labels.get(a.interface) ?? a.interface, a.address),
		);
}

function cpuItems(): HSMenuItem[] {
	const title = cpuPercent === null ? "unavailable" : `${Math.round(cpuPercent)}%`;
	return [activityMonitorItem("cpu", "CPU", title, ActivityMonitorTab.cpu)];
}

function gpuItems(): HSMenuItem[] {
	const gpu = gpuPercent();
	// The CPU tab shows GPU usage too
	return gpu === null
		? []
		: [activityMonitorItem("display", "GPU", `${Math.round(gpu)}%`, ActivityMonitorTab.cpu)];
}

function memoryItems(): HSMenuItem[] {
	const pressure = readMemoryPressure();
	const title = pressure === null ? "unavailable" : `${Math.round(pressure)}%`;
	return [activityMonitorItem("memorychip", "Memory pressure", title, ActivityMonitorTab.memory)];
}

function diskItems(): HSMenuItem[] {
	if (!disk) {
		return [];
	}
	const title = `${formatDisk(disk.available)} available of ${formatDisk(disk.total)}`;
	return [settingsItem("internaldrive", "Disk", title, "com.apple.settings.Storage")];
}

/** Format a duration to the nearest 10 minutes, since they're all estimates. */
function formatEstimate(minutes: number): string {
	const rounded = Math.max(10, Math.round(minutes / 10) * 10);
	const hours = Math.floor(rounded / 60);
	return hours > 0 ? `about ${hours}h ${rounded % 60}m` : `about ${rounded}m`;
}

function batteryItems(): HSMenuItem[] {
	const battery = readBattery();
	if (!battery) {
		return [];
	}
	const minutes = battery.isCharging ? battery.timeToFullCharge : batteryMinutesLeft(battery.capacity);
	const time = minutes === null ? "" : `, ${formatEstimate(minutes)} ${battery.isCharging ? "to full" : "left"}`;
	const title = `${battery.percentage}%${time}`;
	return [settingsItem("battery.100percent", "Battery", title, "com.apple.Battery-Settings.extension")];
}

function menuItems(): HSMenuItem[] {
	return [
		publicIP ? copyable("globe", "Public IP", publicIP) : iconItem("globe", "Public IP", "unavailable"),
		...deviceIPItems(),
		{ title: "-" },
		...cpuItems(),
		...gpuItems(),
		...memoryItems(),
		...diskItems(),
		...batteryItems(),
	];
}

menubar.setMenu(menuItems);

refreshDisk();
refreshPublicIP();
refreshForever();

export const diskTimer = hs.timer.doEvery(DISK_INTERVAL_SECONDS, refreshDisk);
export const ipTimer = hs.timer.doEvery(IP_INTERVAL_SECONDS, refreshPublicIP);
export const networkWatcher = hs.network.configurationWatcher();
networkWatcher.setKeys(["State:/Network/Global/IPv4"]);
networkWatcher.setCallback(onNetworkChanged);
networkWatcher.start();
