
import { PrivateNetworkServer } from './PrivateNetworkServer';
import { PrivateNetworkProbe } from './PrivateNetworkProbe';

import { NewPrivateNetworkServer, NewPrivateNetworkProbe } from '.';

// PrivateNetworkEndpoint is a single non-fleet endpoint (identified by its IP) and the port/protocol activity observed
// against it, grouped by the role the endpoint played in the communication:
// - Server: ports the endpoint listened on that fleet devices connected TO (endpoint acted as a server)
// - Probe:  ports that fleet devices probed/scanned on the endpoint (endpoint acted as a probe target)
// An endpoint may carry either role or both; an unused role serializes with an empty list. Value
// (not pointer) sub-structs are required by the yaaf-code-gen client-library generator, which only
// supports named-type and slice fields.
export class PrivateNetworkEndpoint {

	// Endpoint IP address 
	public ip: string;

	// Ports fleet devices connected TO (server role) 
	public server: PrivateNetworkServer;

	// Ports fleet devices probed (probe-target role) 
	public probe: PrivateNetworkProbe;

    constructor(ip?: string, server?: PrivateNetworkServer, probe?: PrivateNetworkProbe) { 
        if (ip !== undefined) { this.ip = ip; }
        if (server !== undefined) { this.server = server; }
        if (probe !== undefined) { this.probe = probe; }
    }

}

// New empty instance
export function NewPrivateNetworkEndpoint() : PrivateNetworkEndpoint {
	let result : PrivateNetworkEndpoint = new PrivateNetworkEndpoint();
	result.ip = '';
	result.server = NewPrivateNetworkServer();
	result.probe = NewPrivateNetworkProbe();
	return result;
}


