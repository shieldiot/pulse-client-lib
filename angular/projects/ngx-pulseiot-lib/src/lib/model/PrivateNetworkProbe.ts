
import { PrivateNetworkConnection } from './PrivateNetworkConnection';

// PrivateNetworkProbe holds the ports that fleet devices probed/scanned on the endpoint.
export class PrivateNetworkProbe {

	// Per protocol/port statistics for the probe-target role 
	public targets: PrivateNetworkConnection[];

    constructor(targets?: PrivateNetworkConnection[]) { 
        if (targets !== undefined) { this.targets = targets; }
    }

}

// New empty instance
export function NewPrivateNetworkProbe() : PrivateNetworkProbe {
	let result : PrivateNetworkProbe = new PrivateNetworkProbe();
	result.targets = [];
	return result;
}


