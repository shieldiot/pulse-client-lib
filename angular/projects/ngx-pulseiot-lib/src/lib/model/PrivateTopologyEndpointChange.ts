
import { PrivateTopologyChangeCode } from './PrivateTopologyChangeCode';
import { PrivateEndpointRoleCode } from './PrivateEndpointRoleCode';

// PrivateTopologyEndpointChange is a role change of one endpoint (IP) compared with the baseline days.
export class PrivateTopologyEndpointChange {

	// Endpoint IP address 
	public ip: string;

	// ROLE_CHANGED 
	public status: PrivateTopologyChangeCode;

	// Role on day D 
	public role: PrivateEndpointRoleCode;

	// Role on the most recent baseline day the endpoint appeared 
	public previousRole: PrivateEndpointRoleCode;

	// Baseline days the endpoint appeared on 
	public presentDays: number;

    constructor(ip?: string, status?: PrivateTopologyChangeCode, role?: PrivateEndpointRoleCode, previousRole?: PrivateEndpointRoleCode, presentDays?: number) { 
        if (ip !== undefined) { this.ip = ip; }
        if (status !== undefined) { this.status = status; }
        if (role !== undefined) { this.role = role; }
        if (previousRole !== undefined) { this.previousRole = previousRole; }
        if (presentDays !== undefined) { this.presentDays = presentDays; }
    }

}

// New empty instance
export function NewPrivateTopologyEndpointChange() : PrivateTopologyEndpointChange {
	let result : PrivateTopologyEndpointChange = new PrivateTopologyEndpointChange();
	result.ip = '';
	result.status = 0;
	result.role = 0;
	result.previousRole = 0;
	result.presentDays = 0;
	return result;
}


