
import { NetworkTopologyReportKPIs } from './NetworkTopologyReportKPIs';
import { Distribution } from './Distribution';
import { NetworkTopologyReportParams } from './NetworkTopologyReportParams';
import { BaseEntity } from './BaseEntity';

import { NewNetworkTopologyReportKPIs, NewNetworkTopologyReportParams } from '.';

// NetworkTopologyReport represents topology structure for the report
export class NetworkTopologyReport extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// Global KPIs 
	public KPIs: NetworkTopologyReportKPIs;

	// endpoints Distribution by app_protocol 
	public byAppProtocol: Distribution<string>;

	// endpoints Distribution by country 
	public byCountry: Distribution<string>;

	// endpoints Distribution by owner's name 
	public byName: Distribution<string>;

	// endpoints Distribution by risk (undefined/safe/malicious 0/1/2) 
	public byRisk: Distribution<number>;

	// the filter used to generate this report 
	public filter: NetworkTopologyReportParams;

}

// New empty instance
export function NewNetworkTopologyReport() : NetworkTopologyReport {
	let result : NetworkTopologyReport = new NetworkTopologyReport();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.KPIs = NewNetworkTopologyReportKPIs();
	result.filter = NewNetworkTopologyReportParams();
	return result;
}


