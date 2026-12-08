
import { PublicTarget } from './PublicTarget';

// PublicConnection is one protocol/port of a destination; its id is "<svc_id>|<key>|<proto>/<port>".
export class PublicConnection {

	// Connection id "<svc_id>|<key>|<proto>/<port>" 
	public id: string;

	// Transport protocol: "tcp" | "udp" 
	public proto: string;

	// Destination port (0-65535) 
	public port: number;

	// Well-known application name of the port, when known 
	public application: string;

	// Distinct fleet devices over all targets of the connection 
	public fleet_devices_count: number;

	// Target IPs; each target id is "<connection id>|<ip>" 
	public targets: PublicTarget[];

    constructor(id?: string, proto?: string, port?: number, application?: string, fleet_devices_count?: number, targets?: PublicTarget[]) { 
        if (id !== undefined) { this.id = id; }
        if (proto !== undefined) { this.proto = proto; }
        if (port !== undefined) { this.port = port; }
        if (application !== undefined) { this.application = application; }
        if (fleet_devices_count !== undefined) { this.fleet_devices_count = fleet_devices_count; }
        if (targets !== undefined) { this.targets = targets; }
    }

}

// New empty instance
export function NewPublicConnection() : PublicConnection {
	let result : PublicConnection = new PublicConnection();
	result.id = '';
	result.proto = '';
	result.port = 0;
	result.application = '';
	result.fleet_devices_count = 0;
	result.targets = [];
	return result;
}


