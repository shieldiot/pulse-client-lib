
import { PrivateTopologyChangeCode } from './PrivateTopologyChangeCode';

// PrivateTopologyConnectionChange is a change of one connection (endpoint + direction + protocol/port) compared with
// the baseline days. GONE records carry the last-seen data so the client can draw the connection.
export class PrivateTopologyConnectionChange {

	// Connection id "<ip>|<direction>|<PROTOCOL>/<port>" 
	public id: string;

	// NEW | GONE 
	public status: PrivateTopologyChangeCode;

	// Baseline days the connection appeared on (0 for NEW) 
	public presentDays: number;

	// GONE only: last baseline day the connection appeared [epoch-ms, start-of-day UTC] 
	public lastSeen: number;

	// GONE only: transport protocol, "tcp" | "udp" 
	public protocol: string;

	// GONE only: port number 
	public port: number;

	// GONE only: application name when last seen 
	public application: string;

	// GONE only: fleet devices on the connection when last seen 
	public fleetDevicesCount: number;

    constructor(id?: string, status?: PrivateTopologyChangeCode, presentDays?: number, lastSeen?: number, protocol?: string, port?: number, application?: string, fleetDevicesCount?: number) { 
        if (id !== undefined) { this.id = id; }
        if (status !== undefined) { this.status = status; }
        if (presentDays !== undefined) { this.presentDays = presentDays; }
        if (lastSeen !== undefined) { this.lastSeen = lastSeen; }
        if (protocol !== undefined) { this.protocol = protocol; }
        if (port !== undefined) { this.port = port; }
        if (application !== undefined) { this.application = application; }
        if (fleetDevicesCount !== undefined) { this.fleetDevicesCount = fleetDevicesCount; }
    }

}

// New empty instance
export function NewPrivateTopologyConnectionChange() : PrivateTopologyConnectionChange {
	let result : PrivateTopologyConnectionChange = new PrivateTopologyConnectionChange();
	result.id = '';
	result.status = 0;
	result.presentDays = 0;
	result.lastSeen = 0;
	result.protocol = '';
	result.port = 0;
	result.application = '';
	result.fleetDevicesCount = 0;
	return result;
}


