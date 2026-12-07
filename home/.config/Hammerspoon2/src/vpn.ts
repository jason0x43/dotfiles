// The VPN that work URLs need. A VPN module registers itself here so that
// other modules can check and connect it without depending on it.

export interface Vpn {
	/** Shown to the user, e.g. in notifications */
	name: string;
	/** Whether it's connected, or undefined while that's unknown or changing */
	isConnected(): boolean | undefined;
	connect(): void;
}

let current: Vpn | null = null;

export function registerVpn(vpn: Vpn): void {
	current = vpn;
}

/** The registered VPN, if any. */
export function vpn(): Vpn | null {
	return current;
}
