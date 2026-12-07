
import { BaseEntity } from './BaseEntity';

// DNSRecord represents network statistics of DNS requests
export class DNSRecord extends BaseEntity {

	// Indication to the source location of the record 
	public source: string;

	// Account ID 
	public accountId: string;

	// Stream ID 
	public streamId: string;

	// Device ID 
	public deviceId: string;

	// Device SIM card ID (to support multiple SIMs) 
	public simId: string;

	// Start window time in epoch time milliseconds 
	public startTime: number;

	// End window time in epoch time milliseconds 
	public endTime: number;

	// Fully Qualified Domain Name 
	public fqdn: string;

	// List of A records 
	public records: string[];

}

// New empty instance
export function NewDNSRecord() : DNSRecord {
	let result : DNSRecord = new DNSRecord();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.source = '';
	result.accountId = '';
	result.streamId = '';
	result.deviceId = '';
	result.simId = '';
	result.startTime = 0;
	result.endTime = 0;
	result.fqdn = '';
	result.records = [];
	return result;
}


