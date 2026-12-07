

// NetworkTopologyRecord represents raw data structure of BigQuery table
export class NetworkTopologyRecord {

	// Stream ID - not persisted 
	public streamId: string;

	// hash of (dst_ip,dst_dns,dst_port,protocol,app_protocol,app_name) or your chosen tuple 
	public hashValue: number;

	// when this endpoint/topology row was observed 
	public observedAtMicros: number;

	// Destination IP address 
	public dstIP: string;

	// Comma-separated list of DNS names 
	public dstDNS: string;

	// Destination port number 
	public dstPort: number;

	// IP Protocol used in layer 3 (e.g., TCP, UDP) 
	public protocol: string;

	// Applicative Protocol used in layer 7 (e.g., HTTP, MQTT) 
	public appProtocol: string;

	// Additional information about the application 
	public appName: string;

	// Number of devices communicating with this IP 
	public devices: number;

	// IP Geo location provided as WKT format 
	public geo: string;

	// IP Owner name 
	public name: string;

	// IP Owner address 
	public address: string;

	// Does this endpoint involved in malicious activity 
	public malicious: boolean;

	// List of malicious activities tags 
	public tags: string[];

	// Country code 
	public country: string;

	// Does this endpoint is blocked by ACL/Firewall rules (no incoming traffic) 
	public blocked: boolean;

    constructor(streamId?: string, hashValue?: number, observedAtMicros?: number, dstIP?: string, dstDNS?: string, dstPort?: number, protocol?: string, appProtocol?: string, appName?: string, devices?: number, geo?: string, name?: string, address?: string, malicious?: boolean, tags?: string[], country?: string, blocked?: boolean) { 
        if (streamId !== undefined) { this.streamId = streamId; }
        if (hashValue !== undefined) { this.hashValue = hashValue; }
        if (observedAtMicros !== undefined) { this.observedAtMicros = observedAtMicros; }
        if (dstIP !== undefined) { this.dstIP = dstIP; }
        if (dstDNS !== undefined) { this.dstDNS = dstDNS; }
        if (dstPort !== undefined) { this.dstPort = dstPort; }
        if (protocol !== undefined) { this.protocol = protocol; }
        if (appProtocol !== undefined) { this.appProtocol = appProtocol; }
        if (appName !== undefined) { this.appName = appName; }
        if (devices !== undefined) { this.devices = devices; }
        if (geo !== undefined) { this.geo = geo; }
        if (name !== undefined) { this.name = name; }
        if (address !== undefined) { this.address = address; }
        if (malicious !== undefined) { this.malicious = malicious; }
        if (tags !== undefined) { this.tags = tags; }
        if (country !== undefined) { this.country = country; }
        if (blocked !== undefined) { this.blocked = blocked; }
    }

}

// New empty instance
export function NewNetworkTopologyRecord() : NetworkTopologyRecord {
	let result : NetworkTopologyRecord = new NetworkTopologyRecord();
	result.streamId = '';
	result.hashValue = 0;
	result.observedAtMicros = 0;
	result.dstIP = '';
	result.dstDNS = '';
	result.dstPort = 0;
	result.protocol = '';
	result.appProtocol = '';
	result.appName = '';
	result.devices = 0;
	result.geo = '';
	result.name = '';
	result.address = '';
	result.malicious = false;
	result.tags = [];
	result.country = '';
	result.blocked = false;
	return result;
}


