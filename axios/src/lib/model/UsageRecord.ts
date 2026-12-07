
import { BaseEntity } from './BaseEntity';

// UsageRecord represents network statistics
export class UsageRecord extends BaseEntity {

	// Indication to the source location of the record, can be a comma-separated list since one usage record can be a result of multiple pcap files 
	public source: string;

	// Account ID 
	public accountId: string;

	// Stream ID 
	public streamId: string;

	// Device ID 
	public deviceId: string;

	// Device SIM card ID (to support multiple SIMs) 
	public simId: string;

	// Device IP 
	public deviceIp: string;

	// Start window time in epoch time milliseconds 
	public startTime: number;

	// End window time in epoch time milliseconds 
	public endTime: number;

	// List of source ports 
	public srcPortsList: number[];

	// Number of source ports 
	public srcPortsCount: number;

	// List of destination ports 
	public dstPortsList: number[];

	// Number of destination ports 
	public dstPortsCount: number;

	// List of outbound endpoints 
	public endpointsList: string[];

	// Number of outbound endpoints (IPs) 
	public endpointsCount: number;

	// List of outbound endpoints that sent data to the device 
	public srcEndpoints: string[];

	// Number of outbound endpoints that sent data to the device 
	public srcEndpointsCount: number;

	// List of outbound endpoints that received data from the device 
	public dstEndpoints: string[];

	// Number of outbound endpoints that received data from the device 
	public dstEndpointsCount: number;

	// Number of incoming packets (to the device) 
	public packetsIn: number;

	// Number of outgoing packets (from the device) 
	public packetsOut: number;

	// Total number of incoming bytes (to the device) 
	public bytesIn: number;

	// Total number of outgoing bytes (from the device) 
	public bytesOut: number;

	// Number of outgoing Ack flags (applicable only for TCP based protocols) 
	public srcAckFlags: number;

	// Number of incoming Ack flags (applicable only for TCP based protocols) 
	public dstAckFlags: number;

	// Number of outgoing Syn flags (applicable only for TCP based protocols) 
	public srcSynFlags: number;

	// Number of incoming Syn flags (applicable only for TCP based protocols) 
	public dstSynFlags: number;

	// Number of outgoing Rst flags (applicable only for TCP based protocols) 
	public srcRstFlags: number;

	// Number of incoming Rst flags (applicable only for TCP based protocols) 
	public dstRstFlags: number;

	// List of labels 
	public labels: string[];

	// Internal helper field: Map of source ports (mapped to counter) 
	public srcPortsMap: Record<string,any>;

	// Internal helper field: Map of destination ports (mapped to counter) 
	public dstPortsMap: Record<string,any>;

	// Internal helper field: Map of endpoints (mapped to direction) 
	public endpointsMap: Record<string,any>;

}

// New empty instance
export function NewUsageRecord() : UsageRecord {
	let result : UsageRecord = new UsageRecord();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.source = '';
	result.accountId = '';
	result.streamId = '';
	result.deviceId = '';
	result.simId = '';
	result.deviceIp = '';
	result.startTime = 0;
	result.endTime = 0;
	result.srcPortsList = [];
	result.srcPortsCount = 0;
	result.dstPortsList = [];
	result.dstPortsCount = 0;
	result.endpointsList = [];
	result.endpointsCount = 0;
	result.srcEndpoints = [];
	result.srcEndpointsCount = 0;
	result.dstEndpoints = [];
	result.dstEndpointsCount = 0;
	result.packetsIn = 0;
	result.packetsOut = 0;
	result.bytesIn = 0;
	result.bytesOut = 0;
	result.srcAckFlags = 0;
	result.dstAckFlags = 0;
	result.srcSynFlags = 0;
	result.dstSynFlags = 0;
	result.srcRstFlags = 0;
	result.dstRstFlags = 0;
	result.labels = [];
	return result;
}


