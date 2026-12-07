

// NetworkTopologyReportKPIs represents list of global KPIs for topology
export class NetworkTopologyReportKPIs {

	// number of distinct Public IPs 
	public publicIPCount: number;

	// number of distinct Public DNS 
	public publicDNSCount: number;

	// number of distinct countries 
	public countriesCount: number;

	// number of distinct locations 
	public locationsCount: number;

	// number of distinct ports 
	public portsCount: number;

	// number of distinct IP protocols (TCP, UDP, ICMP) 
	public protocolsCount: number;

	// number of distinct applications 
	public applicationsCount: number;

	// number of distinct suspicious endpoints 
	public suspiciousCount: number;

    constructor(publicIPCount?: number, publicDNSCount?: number, countriesCount?: number, locationsCount?: number, portsCount?: number, protocolsCount?: number, applicationsCount?: number, suspiciousCount?: number) { 
        if (publicIPCount !== undefined) { this.publicIPCount = publicIPCount; }
        if (publicDNSCount !== undefined) { this.publicDNSCount = publicDNSCount; }
        if (countriesCount !== undefined) { this.countriesCount = countriesCount; }
        if (locationsCount !== undefined) { this.locationsCount = locationsCount; }
        if (portsCount !== undefined) { this.portsCount = portsCount; }
        if (protocolsCount !== undefined) { this.protocolsCount = protocolsCount; }
        if (applicationsCount !== undefined) { this.applicationsCount = applicationsCount; }
        if (suspiciousCount !== undefined) { this.suspiciousCount = suspiciousCount; }
    }

}

// New empty instance
export function NewNetworkTopologyReportKPIs() : NetworkTopologyReportKPIs {
	let result : NetworkTopologyReportKPIs = new NetworkTopologyReportKPIs();
	result.publicIPCount = 0;
	result.publicDNSCount = 0;
	result.countriesCount = 0;
	result.locationsCount = 0;
	result.portsCount = 0;
	result.protocolsCount = 0;
	result.applicationsCount = 0;
	result.suspiciousCount = 0;
	return result;
}


