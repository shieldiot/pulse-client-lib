
import { DeviceReport } from './DeviceReport';
import { Distribution } from './Distribution';
import { Account } from './Account';

import { NewAccountSettings, NewDeviceReport } from '.';

// AccountReportDTO includes additional data related to Account for display
export class AccountReportDTO extends Account {

	// last Shieldex (health score ) 
	public healthScore: number;

	// total number of members for account 
	public membersCount: number;

	// latest device report for account 
	public latestDeviceReport: DeviceReport;

	// device distribution per status for account 
	public deviceDistributionByStatus: Distribution<number>;

}

// New empty instance
export function NewAccountReportDTO() : AccountReportDTO {
	let result : AccountReportDTO = new AccountReportDTO();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.name = '';
	result.externalId = '';
	result.providerAPN = '';
	result.description = '';
	result.type = 0;
	result.status = 0;
	result.groups = [];
	result.expiredOn = 0;
	result.tags = [];
	result.labels = [];
	result.settings = NewAccountSettings();
	result.healthScore = 0;
	result.membersCount = 0;
	result.latestDeviceReport = NewDeviceReport();
	return result;
}


