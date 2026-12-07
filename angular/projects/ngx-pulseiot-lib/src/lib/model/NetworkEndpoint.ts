

// NetworkEndpoint represents a unique external endpoint in a network topology
export class NetworkEndpoint {

	// The primary DNS name 
	public mainDns: string;

	// Other DNS names 
	public dnsList: string[];

	// List of IPs 
	public ipList: string[];

	// Port number 
	public port: number;

	// IP Protocol used in layer 3 (e.g., TCP, UDP) 
	public ipProtocol: string;

	// Applicative Protocol used in layer 7 (e.g., HTTP, MQTT) 
	public appProtocol: string;

	// Additional information about the application 
	public appName: string;

	// Number of devices communicating with this IP 
	public deviceCount: number;

	// IP Geo location provided as WKT format 
	public geo: string;

	// IP Owner name 
	public name: string;

	// IP Owner address 
	public addr: string;

	// Does this endpoint involved in malicious activity 
	public malicious: boolean;

	// List of malicious activities tags 
	public tags: string;

    constructor(mainDns?: string, dnsList?: string[], ipList?: string[], port?: number, ipProtocol?: string, appProtocol?: string, appName?: string, deviceCount?: number, geo?: string, name?: string, addr?: string, malicious?: boolean, tags?: string) { 
        if (mainDns !== undefined) { this.mainDns = mainDns; }
        if (dnsList !== undefined) { this.dnsList = dnsList; }
        if (ipList !== undefined) { this.ipList = ipList; }
        if (port !== undefined) { this.port = port; }
        if (ipProtocol !== undefined) { this.ipProtocol = ipProtocol; }
        if (appProtocol !== undefined) { this.appProtocol = appProtocol; }
        if (appName !== undefined) { this.appName = appName; }
        if (deviceCount !== undefined) { this.deviceCount = deviceCount; }
        if (geo !== undefined) { this.geo = geo; }
        if (name !== undefined) { this.name = name; }
        if (addr !== undefined) { this.addr = addr; }
        if (malicious !== undefined) { this.malicious = malicious; }
        if (tags !== undefined) { this.tags = tags; }
    }

}

// New empty instance
export function NewNetworkEndpoint() : NetworkEndpoint {
	let result : NetworkEndpoint = new NetworkEndpoint();
	result.mainDns = '';
	result.dnsList = [];
	result.ipList = [];
	result.port = 0;
	result.ipProtocol = '';
	result.appProtocol = '';
	result.appName = '';
	result.deviceCount = 0;
	result.geo = '';
	result.name = '';
	result.addr = '';
	result.malicious = false;
	result.tags = '';
	return result;
}


