
import { BoolTypeCode } from './BoolTypeCode';

// NetworkTopologyReportParams parameters aggregator for network topology report query
export class NetworkTopologyReportParams {

	// Filter by StreamId 
	public streamId: string;

	// Filter by Destination IP address(es) 
	public dstIp: string[];

	// Filter by DNS name(s) 
	public dstDns: string[];

	// Filter by port number(s) 
	public dstPort: number[];

	// Filter by IP Protocol(s) used in layer 3 (e.g., TCP, UDP) 
	public protocol: string[];

	// Filter by Applicative Protocol(s) used in layer 7 (e.g., HTTP, MQTT) 
	public appProtocol: string[];

	// Filter by IP owner name(s) 
	public name: string[];

	// Filter by Country code(s) 
	public country: string[];

	// Filter by geo location (WKT point, e.g. "POINT(-6.267 53.344)") 
	public geo: string;

	// Does this endpoint involved in malicious activity 
	public malicious: BoolTypeCode;

	// Does this endpoint is blocked by ACL/Firewall rules (no incoming traffic) 
	public blocked: BoolTypeCode;

	// Sort descriptor (field name with suffix +/- for sort order) 
	public sort: string;

	// Page number for pagination 
	public page: number;

	// Page size: number of items per page 
	public size: number;

    constructor(streamId?: string, dstIp?: string[], dstDns?: string[], dstPort?: number[], protocol?: string[], appProtocol?: string[], name?: string[], country?: string[], geo?: string, malicious?: BoolTypeCode, blocked?: BoolTypeCode, sort?: string, page?: number, size?: number) { 
        if (streamId !== undefined) { this.streamId = streamId; }
        if (dstIp !== undefined) { this.dstIp = dstIp; }
        if (dstDns !== undefined) { this.dstDns = dstDns; }
        if (dstPort !== undefined) { this.dstPort = dstPort; }
        if (protocol !== undefined) { this.protocol = protocol; }
        if (appProtocol !== undefined) { this.appProtocol = appProtocol; }
        if (name !== undefined) { this.name = name; }
        if (country !== undefined) { this.country = country; }
        if (geo !== undefined) { this.geo = geo; }
        if (malicious !== undefined) { this.malicious = malicious; }
        if (blocked !== undefined) { this.blocked = blocked; }
        if (sort !== undefined) { this.sort = sort; }
        if (page !== undefined) { this.page = page; }
        if (size !== undefined) { this.size = size; }
    }

}

// New empty instance
export function NewNetworkTopologyReportParams() : NetworkTopologyReportParams {
	let result : NetworkTopologyReportParams = new NetworkTopologyReportParams();
	result.streamId = '';
	result.dstIp = [];
	result.dstDns = [];
	result.dstPort = [];
	result.protocol = [];
	result.appProtocol = [];
	result.name = [];
	result.country = [];
	result.geo = '';
	result.malicious = 0;
	result.blocked = 0;
	result.sort = '';
	result.page = 0;
	result.size = 0;
	return result;
}


