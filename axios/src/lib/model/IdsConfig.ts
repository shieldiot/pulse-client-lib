
import { IdsList } from './IdsList';

// IdsConfig is the IDS configuration
export class IdsConfig {

	// List of IDS rules SIDs to exclude from processing for a stream 
	public excludeIdsRulesSids: string[];

	// List of IDS rules lists to apply for a stream 
	public idsLists: IdsList[];

	// will contain list of well-known DNS servers ( IPs) that in use by a stream's end-points 
	public authorizedDnsServers: string[];

	// will contain list of well-known FTP servers ( IPs) that in use by a stream's end-points 
	public authorizedFtpServers: string[];

	// will contain list of well-known Modbus pollers ( masters ) servers ( IPs) that in use by a stream's end-points 
	public modbusMasters: string[];

	// list of Modbus ports ( 502,503,504...) 
	public modbusPorts: number[];

	// list of ports, on external end-points, that internal end-points maintain long-lasted (>3600 secs) or persisted connections with. 
	public longSessionsPorts: number[];

    constructor(excludeIdsRulesSids?: string[], idsLists?: IdsList[], authorizedDnsServers?: string[], authorizedFtpServers?: string[], modbusMasters?: string[], modbusPorts?: number[], longSessionsPorts?: number[]) { 
        if (excludeIdsRulesSids !== undefined) { this.excludeIdsRulesSids = excludeIdsRulesSids; }
        if (idsLists !== undefined) { this.idsLists = idsLists; }
        if (authorizedDnsServers !== undefined) { this.authorizedDnsServers = authorizedDnsServers; }
        if (authorizedFtpServers !== undefined) { this.authorizedFtpServers = authorizedFtpServers; }
        if (modbusMasters !== undefined) { this.modbusMasters = modbusMasters; }
        if (modbusPorts !== undefined) { this.modbusPorts = modbusPorts; }
        if (longSessionsPorts !== undefined) { this.longSessionsPorts = longSessionsPorts; }
    }

}

// New empty instance
export function NewIdsConfig() : IdsConfig {
	let result : IdsConfig = new IdsConfig();
	result.excludeIdsRulesSids = [];
	result.idsLists = [];
	result.authorizedDnsServers = [];
	result.authorizedFtpServers = [];
	result.modbusMasters = [];
	result.modbusPorts = [];
	result.longSessionsPorts = [];
	return result;
}


