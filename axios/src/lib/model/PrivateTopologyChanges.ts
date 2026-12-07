
import { PrivateTopologyEndpointChange } from './PrivateTopologyEndpointChange';
import { PrivateTopologyConnectionChange } from './PrivateTopologyConnectionChange';
import { BaseEntity } from './BaseEntity';

// PrivateTopologyChanges is the structural difference between the private topology snapshot of one day (D) and the
// snapshots of the 7 days before it (the baseline, D-7 .. D-1). Changes are tracked per connection; the status of an
// endpoint or a service (new, gone) is derived from its connections by the client. Endpoint role changes are the only
// endpoint-level records. Only changed items are listed: anything not listed is unchanged or intermittent. It is
// computed by pulse-api from the daily snapshot files and returned via rest.NewEntityResponse; it is never persisted.
export class PrivateTopologyChanges extends BaseEntity {

	// Day D [epoch-ms, start-of-day UTC] 
	public snapshotTime: number;

	// First baseline day (D-7) [epoch-ms, start-of-day UTC] 
	public baselineFrom: number;

	// Last baseline day (D-1) [epoch-ms, start-of-day UTC] 
	public baselineTo: number;

	// Number of baseline days that have a snapshot (0-7) 
	public baselineDays: number;

	// True when fewer than 3 baseline days exist; the lists are then empty 
	public insufficientBaseline: boolean;

	// Endpoints that changed role 
	public endpoints: PrivateTopologyEndpointChange[];

	// Connections that are new or gone 
	public connections: PrivateTopologyConnectionChange[];

}

// New empty instance
export function NewPrivateTopologyChanges() : PrivateTopologyChanges {
	let result : PrivateTopologyChanges = new PrivateTopologyChanges();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.snapshotTime = 0;
	result.baselineFrom = 0;
	result.baselineTo = 0;
	result.baselineDays = 0;
	result.insufficientBaseline = false;
	result.endpoints = [];
	result.connections = [];
	return result;
}


