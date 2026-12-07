
import { BaseEntityEx } from './BaseEntityEx';
import { AccountTypeCode } from './AccountTypeCode';
import { AccountStatusCode } from './AccountStatusCode';

// AccountInfo is a summarized information about the account which is part of the deployment info
export class AccountInfo extends BaseEntityEx {

	// Deployment ID 
	public deploymentId: string;

	// Account name 
	public name: string;

	// Account Type: UNDEFINED | DEMO | TRIAL | PARTNER | CUSTOMER 
	public type: AccountTypeCode;

	// Account status: UNDEFINED | ACTIVE | SUSPENDED 
	public status: AccountStatusCode;

	// List of associated FeaturesGroup ids (for feature toggle) 
	public groups: string[];

	// The total number of devices per stream in the account 
	public totalDevices: Record<string,any>;

	// The total number of active devices per stream in the account 
	public activeDevices: Record<string,any>;

	// The total number of alerts per stream in the last 24 hours 
	public dailyAlerts: Record<string,any>;

	// The total number of rules per stream in this account 
	public totalRules: Record<string,any>;

	// The total number of members in the account 
	public totalMembers: number;

	// Shield index events count 
	public shieldexEventCount: number;

	// Shield index score (1-100) 
	public sheildexScore: number;

	// Shield index trend (Up / Down) 
	public sheildexTrend: string;

}

// New empty instance
export function NewAccountInfo() : AccountInfo {
	let result : AccountInfo = new AccountInfo();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.deploymentId = '';
	result.name = '';
	result.type = 0;
	result.status = 0;
	result.groups = [];
	result.totalMembers = 0;
	result.shieldexEventCount = 0;
	result.sheildexScore = 0;
	result.sheildexTrend = '';
	return result;
}


