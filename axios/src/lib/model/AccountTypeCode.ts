
import { Tuple } from '.';


// AccountTypeCode represents the account type: DEMO | TRIAL | PARTNER ...
export enum AccountTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Demo account [1] 
    DEMO = 1,

    // Trial account for pilots [2] 
    TRIAL = 2,

    // Active account for partners [3] 
    PARTNER = 3,

    // Active account for paying customers [4] 
    CUSTOMER = 4,

}

// Return list of AccountTypeCode values and their display names
export function GetAccountTypeCodes() : Tuple<AccountTypeCode, string>[] {
	let result : Tuple<AccountTypeCode, string>[] = [];
    
	result.push(new Tuple<AccountTypeCode, string>(AccountTypeCode.DEMO, 'AccountTypeCode.DEMO'))
	result.push(new Tuple<AccountTypeCode, string>(AccountTypeCode.TRIAL, 'AccountTypeCode.TRIAL'))
	result.push(new Tuple<AccountTypeCode, string>(AccountTypeCode.PARTNER, 'AccountTypeCode.PARTNER'))
	result.push(new Tuple<AccountTypeCode, string>(AccountTypeCode.CUSTOMER, 'AccountTypeCode.CUSTOMER'))
	
    return result;
}

// Return map of AccountTypeCode values and their display names
export function MapAccountTypeCodes() : Map<AccountTypeCode, string> {
    let result = new Map<AccountTypeCode, string>();
    result.set(AccountTypeCode.UNDEFINED, 'Undefined');
	result.set(AccountTypeCode.DEMO, 'Demo');
	result.set(AccountTypeCode.TRIAL, 'Trial');
	result.set(AccountTypeCode.PARTNER, 'Partner');
	result.set(AccountTypeCode.CUSTOMER, 'Customer');
	
    return result;
}
