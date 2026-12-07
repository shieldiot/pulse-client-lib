
import { BaseEntity } from './BaseEntity';

// SessionRecord represents network statistics for a session
export class SessionRecord extends BaseEntity {

	// Indication to the source location of the record 
	public source: string;

	// Session ID 
	public sessionId: string;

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

	// Device IP 
	public deviceIp: string;

	// Device Port 
	public devicePort: number;

	// Destination (remote) IP 
	public dstIp: string;

	// Destination (remote) Port 
	public dstPort: number;

	// Destination (remote) FQDN 
	public dstDns: string;

	// Protocol 
	public protocol: string;

	// Number of incoming packets (to the device) 
	public packetsIn: number;

	// Number of outgoing packets (from the device) 
	public packetsOut: number;

	// Total number of incoming bytes (to the device) 
	public bytesIn: number;

	// Total number of outgoing bytes (from the device) 
	public bytesOut: number;

	// List of labels 
	public labels: string[];

}

// New empty instance
export function NewSessionRecord() : SessionRecord {
	let result : SessionRecord = new SessionRecord();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.source = '';
	result.sessionId = '';
	result.accountId = '';
	result.streamId = '';
	result.deviceId = '';
	result.simId = '';
	result.startTime = 0;
	result.endTime = 0;
	result.deviceIp = '';
	result.devicePort = 0;
	result.dstIp = '';
	result.dstPort = 0;
	result.dstDns = '';
	result.protocol = '';
	result.packetsIn = 0;
	result.packetsOut = 0;
	result.bytesIn = 0;
	result.bytesOut = 0;
	result.labels = [];
	return result;
}


