
import { PrivateNetworkEndpoint } from './PrivateNetworkEndpoint';
import { BaseEntity } from './BaseEntity';

// PrivateNetworkSnapshot represents the private (non-fleet) network topology of a stream at a point
// in time. It is read from the per-day GCS file and enriched at request time, then returned via
// rest.NewEntityResponse (which requires an Entity). It is NEVER persisted by pulse-api, so the
// identity methods below are nominal — there is no backing table or index.
export class PrivateNetworkSnapshot extends BaseEntity {

	// Account id 
	public account_id: string;

	// Stream id 
	public stream_id: string;

	// Payload schema version 
	public schema_version: number;

	// Snapshot time [Epoch milliseconds Timestamp] 
	public snapshot_time: number;

	// Private non-fleet endpoints 
	public endpoints: PrivateNetworkEndpoint[];

}

// New empty instance
export function NewPrivateNetworkSnapshot() : PrivateNetworkSnapshot {
	let result : PrivateNetworkSnapshot = new PrivateNetworkSnapshot();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.account_id = '';
	result.stream_id = '';
	result.schema_version = 0;
	result.snapshot_time = 0;
	result.endpoints = [];
	return result;
}


