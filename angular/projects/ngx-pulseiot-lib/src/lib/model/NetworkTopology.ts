
import { NetworkEndpoint } from './NetworkEndpoint';
import { BaseEntity } from './BaseEntity';

// NetworkTopology represents an account's network structure
export class NetworkTopology extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// List of endpoints 
	public endpoints: NetworkEndpoint[];

}

// New empty instance
export function NewNetworkTopology() : NetworkTopology {
	let result : NetworkTopology = new NetworkTopology();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.endpoints = [];
	return result;
}


