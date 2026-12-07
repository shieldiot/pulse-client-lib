
import { PrivateNetworkConnection } from './PrivateNetworkConnection';

// PrivateNetworkServer holds the ports the endpoint listened on that fleet devices connected TO.
export class PrivateNetworkServer {

	// Per protocol/port statistics for the server role 
	public listeners: PrivateNetworkConnection[];

    constructor(listeners?: PrivateNetworkConnection[]) { 
        if (listeners !== undefined) { this.listeners = listeners; }
    }

}

// New empty instance
export function NewPrivateNetworkServer() : PrivateNetworkServer {
	let result : PrivateNetworkServer = new PrivateNetworkServer();
	result.listeners = [];
	return result;
}


