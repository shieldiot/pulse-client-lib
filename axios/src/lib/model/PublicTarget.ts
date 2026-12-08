

// PublicTarget is one target IP of a connection (a "row"; its id is "<svc_id>|<key>|<proto>/<port>|<ip>").
export class PublicTarget {

	// Target IP address 
	public ip: string;

	// Distinct fleet devices that reached this target 
	public fleet_devices_count: number;

	// Sessions on the capture day 
	public sessions_count: number;

	// Bytes received by the devices (server → device) 
	public usage_bytes_in: number;

	// Bytes sent by the devices (device → server) 
	public usage_bytes_out: number;

    constructor(ip?: string, fleet_devices_count?: number, sessions_count?: number, usage_bytes_in?: number, usage_bytes_out?: number) { 
        if (ip !== undefined) { this.ip = ip; }
        if (fleet_devices_count !== undefined) { this.fleet_devices_count = fleet_devices_count; }
        if (sessions_count !== undefined) { this.sessions_count = sessions_count; }
        if (usage_bytes_in !== undefined) { this.usage_bytes_in = usage_bytes_in; }
        if (usage_bytes_out !== undefined) { this.usage_bytes_out = usage_bytes_out; }
    }

}

// New empty instance
export function NewPublicTarget() : PublicTarget {
	let result : PublicTarget = new PublicTarget();
	result.ip = '';
	result.fleet_devices_count = 0;
	result.sessions_count = 0;
	result.usage_bytes_in = 0;
	result.usage_bytes_out = 0;
	return result;
}


