
import { Tuple } from '.';


// AccountStatusCode represents the account status: ACTIVE | SUSPENDED | DELETED | PENDING
export enum AccountStatusCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Active account [1] 
    ACTIVE = 1,

    // Suspended (non-active) account [2] 
    SUSPENDED = 2,

    // Deleted account [3] 
    DELETED = 3,

    // Pending account, awaiting activation by a Super User [4] 
    PENDING = 4,

}

// Return list of AccountStatusCode values and their display names
export function GetAccountStatusCodes() : Tuple<AccountStatusCode, string>[] {
	let result : Tuple<AccountStatusCode, string>[] = [];
    
	result.push(new Tuple<AccountStatusCode, string>(AccountStatusCode.ACTIVE, 'AccountStatusCode.ACTIVE'))
	result.push(new Tuple<AccountStatusCode, string>(AccountStatusCode.SUSPENDED, 'AccountStatusCode.SUSPENDED'))
	result.push(new Tuple<AccountStatusCode, string>(AccountStatusCode.DELETED, 'AccountStatusCode.DELETED'))
	result.push(new Tuple<AccountStatusCode, string>(AccountStatusCode.PENDING, 'AccountStatusCode.PENDING'))
	
    return result;
}

// Return map of AccountStatusCode values and their display names
export function MapAccountStatusCodes() : Map<AccountStatusCode, string> {
    let result = new Map<AccountStatusCode, string>();
    result.set(AccountStatusCode.UNDEFINED, 'Undefined');
	result.set(AccountStatusCode.ACTIVE, 'Active');
	result.set(AccountStatusCode.SUSPENDED, 'Suspended');
	result.set(AccountStatusCode.DELETED, 'Deleted');
	result.set(AccountStatusCode.PENDING, 'Pending');
	
    return result;
}
