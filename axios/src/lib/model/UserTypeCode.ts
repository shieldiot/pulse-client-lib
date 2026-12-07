
import { Tuple } from '.';


// UserTypeCode represents the list of user types: SYSADMIN | SUPPORT | USER | SERVICE | SERVICE_SYSADMIN ...
export enum UserTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // System administrator has access to all accounts and permissions to perform all actions [1] 
    SYSADMIN = 1,

    // Support user has view permissions only for all accounts that enabled option Enable Support [2] 
    SUPPORT = 2,

    // Account user - has access to specific accounts with role based access control [3] 
    USER = 3,

    // Account service - to be used by other systems to perform actions using the API (can't login as a user to the portal) [4] 
    SERVICE = 4,

    // Service account with system administrator rights - API only (can't login as a user to the portal), full access to all accounts [5] 
    SERVICE_SYSADMIN = 5,

}

// Return list of UserTypeCode values and their display names
export function GetUserTypeCodes() : Tuple<UserTypeCode, string>[] {
	let result : Tuple<UserTypeCode, string>[] = [];
    
	result.push(new Tuple<UserTypeCode, string>(UserTypeCode.SYSADMIN, 'UserTypeCode.SYSADMIN'))
	result.push(new Tuple<UserTypeCode, string>(UserTypeCode.SUPPORT, 'UserTypeCode.SUPPORT'))
	result.push(new Tuple<UserTypeCode, string>(UserTypeCode.USER, 'UserTypeCode.USER'))
	result.push(new Tuple<UserTypeCode, string>(UserTypeCode.SERVICE, 'UserTypeCode.SERVICE'))
	result.push(new Tuple<UserTypeCode, string>(UserTypeCode.SERVICE_SYSADMIN, 'UserTypeCode.SERVICE_SYSADMIN'))
	
    return result;
}

// Return map of UserTypeCode values and their display names
export function MapUserTypeCodes() : Map<UserTypeCode, string> {
    let result = new Map<UserTypeCode, string>();
    result.set(UserTypeCode.UNDEFINED, 'Undefined');
	result.set(UserTypeCode.SYSADMIN, 'Sysadmin');
	result.set(UserTypeCode.SUPPORT, 'Support');
	result.set(UserTypeCode.USER, 'User');
	result.set(UserTypeCode.SERVICE, 'Service');
	result.set(UserTypeCode.SERVICE_SYSADMIN, 'Service SysAdmin');
	
    return result;
}
