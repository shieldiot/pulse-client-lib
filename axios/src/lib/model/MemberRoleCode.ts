
import { Tuple } from '.';


// MemberRoleCode represents the list of roles available for a user in the account: ADMIN | SUPERVISOR | OPERATOR ...
export enum MemberRoleCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Account administrator can perform all operations [1] 
    ADMIN = 1,

    // Supervisor can perform operations on events and generate reports [2] 
    SUPERVISOR = 2,

    // Account operator can perform operations on events only [3] 
    OPERATOR = 3,

    // Viewer has read-only permissions only [4] 
    VIEWER = 4,

}

// Return list of MemberRoleCode values and their display names
export function GetMemberRoleCodes() : Tuple<MemberRoleCode, string>[] {
	let result : Tuple<MemberRoleCode, string>[] = [];
    
	result.push(new Tuple<MemberRoleCode, string>(MemberRoleCode.ADMIN, 'MemberRoleCode.ADMIN'))
	result.push(new Tuple<MemberRoleCode, string>(MemberRoleCode.SUPERVISOR, 'MemberRoleCode.SUPERVISOR'))
	result.push(new Tuple<MemberRoleCode, string>(MemberRoleCode.OPERATOR, 'MemberRoleCode.OPERATOR'))
	result.push(new Tuple<MemberRoleCode, string>(MemberRoleCode.VIEWER, 'MemberRoleCode.VIEWER'))
	
    return result;
}

// Return map of MemberRoleCode values and their display names
export function MapMemberRoleCodes() : Map<MemberRoleCode, string> {
    let result = new Map<MemberRoleCode, string>();
    result.set(MemberRoleCode.UNDEFINED, 'Undefined');
	result.set(MemberRoleCode.ADMIN, 'Admin');
	result.set(MemberRoleCode.SUPERVISOR, 'Supervisor');
	result.set(MemberRoleCode.OPERATOR, 'Operator');
	result.set(MemberRoleCode.VIEWER, 'Viewer');
	
    return result;
}
