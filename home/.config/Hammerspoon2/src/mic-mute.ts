// Global microphone mute, replacing Mic Drop: a hotkey and a menubar icon
// toggle mute on every input device, and a HUD shows the new state.
//
// Devices that support it are muted with their mute control. Ones that don't
// have their input volume set to 0 instead, and restored afterwards.

import { createLogger } from "./log";

const logger = createLogger("mic-mute");

// Mic Drop's shortcut: ctrl+cmd+M
const HOTKEY_MODS = ["ctrl", "cmd"];
const HOTKEY_KEY = "m";

// Input volume restored to a device without a mute control, if its volume
// from before it was muted isn't known (e.g. it was muted before a reload)
const DEFAULT_INPUT_VOLUME = 0.75;

// Sounds played on mute and unmute. Clickier alternatives are in
// accessibility/: "Mouse Keys OFF.aif" and "Mouse Keys ON.aif"
const SOUNDS_DIR = "/System/Library/Components/CoreAudio.component/Contents/SharedSupport/SystemSounds";
const MUTE_SOUND = `${SOUNDS_DIR}/system/mic_mute.caf`;
const UNMUTE_SOUND = `${SOUNDS_DIR}/system/mic_unmute.caf`;
const SOUND_VOLUME = 0.6;

const HUD_SIZE = 180;
const HUD_ICON_SIZE = 80;
const HUD_SECONDS = 1.2;
const HUD_FADE_SECONDS = 0.3;

function symbol(name: string, size: number): HSImage {
	const image = HSImage.fromSymbol(name);
	if (!image) {
		throw new Error(`Couldn't load symbol ${name}`);
	}
	image.size = new HSSize(size, size);
	image.template = true;
	return image;
}

const menubarIcons = { on: symbol("mic", 18), off: symbol("mic.slash", 18) };
const hudIcons = { on: symbol("mic", HUD_ICON_SIZE), off: symbol("mic.slash", HUD_ICON_SIZE) };

function loadSound(path: string): HSSound | null {
	const sound = hs.sound.fromFile(path);
	if (!sound) {
		logger.w(`Couldn't load sound ${path}`);
		return null;
	}
	sound.volume = SOUND_VOLUME;
	return sound;
}

const sounds = { mute: loadSound(MUTE_SOUND), unmute: loadSound(UNMUTE_SOUND) };

function playSound(): void {
	const sound = muted ? sounds.mute : sounds.unmute;
	// Restart it if it's still playing from a quick double toggle
	sound?.stop();
	sound?.play();
}

// Volumes of muted devices that have no mute control, by device UID
const savedVolumes = new Map<string, number>();

function isDeviceMuted(device: HSAudioDevice): boolean {
	return device.inputMuted || device.inputVolume === 0;
}

function setDeviceMuted(device: HSAudioDevice, mute: boolean): void {
	if (!device.isInput) {
		return;
	}

	try {
		device.inputMuted = mute;
	} catch (err) {
		logger.d(`Couldn't set mute on ${device.name}: ${err}`);
	}

	if (device.inputMuted === mute && (mute || device.inputVolume !== 0)) {
		return;
	}

	// No usable mute control, so use the input volume
	const volume = device.inputVolume;
	if (volume === null) {
		logger.w(`${device.name} has no mute or input volume control`);
		return;
	}
	if (mute) {
		if (volume > 0) {
			savedVolumes.set(device.uid, volume);
		}
		device.inputVolume = 0;
	} else {
		if (volume === 0) {
			device.inputVolume = savedVolumes.get(device.uid) ?? DEFAULT_INPUT_VOLUME;
		}
		savedVolumes.delete(device.uid);
	}
}

// The mute state follows the default input device, so a mute left over from
// before a reload is picked up
let muted = (() => {
	const device = hs.audiodevice.defaultInputDevice();
	return device ? isDeviceMuted(device) : false;
})();

const menubar = hs.menubar.create(false, "mic-mute");
menubar.setClickCallback(() => toggle());

function updateMenubar(): void {
	menubar.setIcon(muted ? menubarIcons.off : menubarIcons.on);
	menubar.setTooltip(muted ? "Microphone muted" : "Microphone on");
}

let hud: HSCanvas | null = null;
let hudTimer: HSTimer | null = null;

function showHud(): void {
	hudTimer?.stop();
	hud?.destroy();

	const screen = hs.screen.main();
	if (!screen) {
		return;
	}
	const frame = screen.frame;
	const canvas = hs.canvas.create({
		x: frame.x + (frame.w - HUD_SIZE) / 2,
		y: frame.y + frame.h * 0.7 - HUD_SIZE / 2,
		w: HUD_SIZE,
		h: HUD_SIZE,
	});
	canvas
		.levelValue(hs.canvas.windowLevels.overlay ?? hs.canvas.windowLevels.floating)
		.behavior("canJoinAllSpaces")
		.ignoreMouseEvents(true);

	const iconTop = 28;
	const white = { red: 1, green: 1, blue: 1, alpha: 1 };
	canvas.replaceElements([
		{
			type: "image",
			image: muted ? hudIcons.off : hudIcons.on,
			frame: { x: (HUD_SIZE - HUD_ICON_SIZE) / 2, y: iconTop, w: HUD_ICON_SIZE, h: HUD_ICON_SIZE },
		},
		// The symbol is a template image, drawn black; paint it white
		{ type: "rectangle", action: "fill", fillColor: white, compositeRule: "sourceAtop" },
		// Draw the background behind it
		{
			type: "rectangle",
			action: "fill",
			fillColor: muted
				? { red: 0.75, green: 0.1, blue: 0.1, alpha: 0.85 }
				: { red: 0.1, green: 0.1, blue: 0.1, alpha: 0.75 },
			roundedRectRadii: 24,
			compositeRule: "destinationOver",
		},
		{
			type: "text",
			text: muted ? "Mic muted" : "Mic on",
			textColor: white,
			textSize: 20,
			textWeight: "semibold",
			textAlignment: "center",
			frame: { x: 0, y: iconTop + HUD_ICON_SIZE + 16, w: HUD_SIZE, h: 30 },
		},
	]);
	canvas.show();

	hud = canvas;
	hudTimer = hs.timer.doAfter(HUD_SECONDS, () => {
		canvas.destroy(HUD_FADE_SECONDS);
		if (hud === canvas) {
			hud = null;
		}
	});
}

function setMuted(mute: boolean): void {
	muted = mute;
	for (const device of hs.audiodevice.allInputDevices()) {
		setDeviceMuted(device, mute);
	}
	updateMenubar();
	showHud();
	playSound();
	logger.i(mute ? "Microphone muted" : "Microphone unmuted");
}

export function toggle(): void {
	setMuted(!muted);
}

// Follow mute changes made elsewhere (e.g. in a call app) to the default
// input device
function syncFromDevice(): void {
	const device = hs.audiodevice.defaultInputDevice();
	if (device && isDeviceMuted(device) !== muted) {
		muted = !muted;
		updateMenubar();
	}
}

let watchedDevice: HSAudioDevice | null = null;

function watchDefaultDevice(): void {
	watchedDevice?.off("min", syncFromDevice);
	watchedDevice?.off("vmin", syncFromDevice);
	watchedDevice = hs.audiodevice.defaultInputDevice();
	try {
		watchedDevice?.on("min", syncFromDevice);
		watchedDevice?.on("vmin", syncFromDevice);
	} catch (err) {
		logger.w(`Couldn't watch ${watchedDevice?.name}: ${err}`);
	}
}

// Keep new and newly-default devices in the current state
hs.audiodevice.on("dIn", (device) => {
	if (device instanceof HSAudioDevice) {
		setDeviceMuted(device, muted);
	}
	watchDefaultDevice();
});
hs.audiodevice.on("dev+", (device) => {
	if (device instanceof HSAudioDevice && device.isInput) {
		setDeviceMuted(device, muted);
	}
});

if (muted) {
	for (const device of hs.audiodevice.allInputDevices()) {
		setDeviceMuted(device, true);
	}
}
watchDefaultDevice();
updateMenubar();

if (!hs.hotkey.bind(HOTKEY_MODS, HOTKEY_KEY, toggle)) {
	logger.w(`Couldn't bind ${[...HOTKEY_MODS, HOTKEY_KEY].join("+")}; is Mic Drop still running?`);
}
