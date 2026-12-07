

// PrivateNetworkConnection is the per-(protocol, port) activity record for an endpoint. The exact same shape is shared
// by both the server Listeners and the probe Targets collections.
export class PrivateNetworkConnection {

	// Transport protocol: "tcp" | "udp" 
	public protocol: string;

	// Port number (0-65535) 
	public port: number;

	// Fleet devices observed on this protocol/port 
	public fleet_devices_count: number;

	// Sessions observed on this protocol/port 
	public sessions_count: number;

	// Bytes received (ingress) on this protocol/port 
	public usage_bytes_in: number;

	// Bytes sent (egress) on this protocol/port 
	public usage_bytes_out: number;

	// Detected application / service name (e.g. "SSH") 
	public application: string;

    constructor(protocol?: string, port?: number, fleet_devices_count?: number, sessions_count?: number, usage_bytes_in?: number, usage_bytes_out?: number, application?: string) { 
        if (protocol !== undefined) { this.protocol = protocol; }
        if (port !== undefined) { this.port = port; }
        if (fleet_devices_count !== undefined) { this.fleet_devices_count = fleet_devices_count; }
        if (sessions_count !== undefined) { this.sessions_count = sessions_count; }
        if (usage_bytes_in !== undefined) { this.usage_bytes_in = usage_bytes_in; }
        if (usage_bytes_out !== undefined) { this.usage_bytes_out = usage_bytes_out; }
        if (application !== undefined) { this.application = application; }
    }

}

// New empty instance
export function NewPrivateNetworkConnection() : PrivateNetworkConnection {
	let result : PrivateNetworkConnection = new PrivateNetworkConnection();
	result.protocol = '';
	result.port = 0;
	result.fleet_devices_count = 0;
	result.sessions_count = 0;
	result.usage_bytes_in = 0;
	result.usage_bytes_out = 0;
	result.application = '';
	return result;
}


