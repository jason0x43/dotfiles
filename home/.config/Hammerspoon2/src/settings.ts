// Settings loaded from settings.json in the config directory. This replaces
// the v1 config's copying of settings.json into hs.settings: the file is read
// once, at load time, and its values are exported directly.

import { createLogger } from "./log";

const logger = createLogger("settings");

export interface WorkUrl {
	/** A regular expression matched (unanchored) against the URL */
	pattern: string;
	/** If set, the rule only applies to URLs opened from apps whose name matches this regular expression */
	app?: string;
}

export interface Settings {
	workUrls?: WorkUrl[];
	/** The work VPN's HTTP proxy, used by the Chrome that work URLs open in */
	vpnProxy?: string;
	/** A PAC file choosing which hosts use vpnProxy (a leading ~ is the home directory); without it, all of them do */
	vpnPacFile?: string;
	hass_token?: string;
	hassToken?: string;
	hass_url?: string;
	media_player?: string;
}

function load(): Settings {
	const path = `${hs.appinfo.configDir}/settings.json`;
	if (!hs.fs.exists(path)) {
		return {};
	}

	const content = hs.fs.read(path, 0, 0);
	if (!content) {
		logger.w(`Couldn't read ${path}`);
		return {};
	}

	try {
		return JSON.parse(content) as Settings;
	} catch (err) {
		logger.e(`Couldn't parse ${path}: ${err}`);
		return {};
	}
}

export const settings: Settings = load();

export function hassUrl(): string {
	return settings.hass_url ?? "https://homeassistant.local";
}

// The Home Assistant token lives in the keychain. A token still in
// settings.json is copied there on first use, after which it can be removed
// from the file.
const KEYCHAIN_SERVICE = "hammerspoon2";
const KEYCHAIN_ACCOUNT = "hass_token";

let tokenPromise: Promise<string | undefined> | null = null;

async function loadHassToken(): Promise<string | undefined> {
	try {
		const stored = await hs.keychain.get(KEYCHAIN_SERVICE, KEYCHAIN_ACCOUNT);
		if (stored) {
			return stored;
		}
	} catch (err) {
		logger.e(`Couldn't read the Home Assistant token from the keychain: ${err}`);
	}

	const fromFile = settings.hassToken ?? settings.hass_token;
	if (fromFile) {
		try {
			hs.keychain.set(KEYCHAIN_SERVICE, KEYCHAIN_ACCOUNT, fromFile);
			logger.i(
				"Copied the Home Assistant token to the keychain; it can be removed from settings.json",
			);
		} catch (err) {
			logger.e(`Couldn't store the Home Assistant token in the keychain: ${err}`);
		}
	}
	return fromFile;
}

/** The Home Assistant token, from the keychain (or settings.json as a fallback). */
export function hassToken(): Promise<string | undefined> {
	tokenPromise ??= loadHassToken();
	return tokenPromise;
}
