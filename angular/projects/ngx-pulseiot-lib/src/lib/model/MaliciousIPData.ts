

// MaliciousIPData is a data structure representing malicious IP and its statistics
export class MaliciousIPData {

	// The malicious IP 
	public ip: string;

	// Total related events 
	public totalEvents: number;

	// Total related devices 
	public totalDevices: number;

	// Total number of malicious IPs 
	public totalMaliciousIPs: number;

    constructor(ip?: string, totalEvents?: number, totalDevices?: number, totalMaliciousIPs?: number) { 
        if (ip !== undefined) { this.ip = ip; }
        if (totalEvents !== undefined) { this.totalEvents = totalEvents; }
        if (totalDevices !== undefined) { this.totalDevices = totalDevices; }
        if (totalMaliciousIPs !== undefined) { this.totalMaliciousIPs = totalMaliciousIPs; }
    }

}

// New empty instance
export function NewMaliciousIPData() : MaliciousIPData {
	let result : MaliciousIPData = new MaliciousIPData();
	result.ip = '';
	result.totalEvents = 0;
	result.totalDevices = 0;
	result.totalMaliciousIPs = 0;
	return result;
}


