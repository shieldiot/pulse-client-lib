
import { PublicService } from './PublicService';
import { PublicIpInfo } from './PublicIpInfo';
import { BaseEntity } from './BaseEntity';

// PublicNetworkSnapshot is the public (internet) network topology of a stream for one capture day: the services the
// fleet devices talked to, grouped service → DNS destination → protocol/port connection → target IP. pulse-api builds
// it in memory from the daily device-services file and enriches it at request time from BigQuery and Postgres
// (SHIEL-7387). It is returned via rest.NewEntityResponse (which requires an Entity) and is NEVER persisted.
export class PublicNetworkSnapshot extends BaseEntity {

	// Account id 
	public account_id: string;

	// Stream id 
	public stream_id: string;

	// Payload schema version 
	public schema_version: number;

	// Capture day [epoch-ms, start-of-day UTC] 
	public snapshot_time: number;

	// Services (classified first, then unclassified buckets) 
	public services: PublicService[];

	// Per target IP information (country) 
	public ip_info: Record<string, PublicIpInfo>;

}

// New empty instance
export function NewPublicNetworkSnapshot() : PublicNetworkSnapshot {
	let result : PublicNetworkSnapshot = new PublicNetworkSnapshot();
	result.account_id = '';
	result.stream_id = '';
	result.schema_version = 0;
	result.snapshot_time = 0;
	result.services = [];
	result.ip_info = {};
	return result;
}


