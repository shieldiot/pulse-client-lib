
import { AccountInfo } from './AccountInfo';
import { BaseEntityEx } from './BaseEntityEx';

// DeploymentInfo is a general statistics for a specific deployment
// This data is used by the pulse-api to send statistics to the global dashboard
export class DeploymentInfo extends BaseEntityEx {

	// Account name 
	public name: string;

	// Deployment accounts information 
	public accounts: AccountInfo[];

	// Temporary access token to access deployment endpoint for inquiry 
	public accessToken: string;

	// Cloud project id 
	public cloudProjectId: string;

	// Cloud region 
	public cloudRegion: string;

}

// New empty instance
export function NewDeploymentInfo() : DeploymentInfo {
	let result : DeploymentInfo = new DeploymentInfo();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.name = '';
	result.accounts = [];
	result.accessToken = '';
	result.cloudProjectId = '';
	result.cloudRegion = '';
	return result;
}


