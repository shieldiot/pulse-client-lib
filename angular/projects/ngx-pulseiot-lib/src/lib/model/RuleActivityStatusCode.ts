
import { Tuple } from '.';


// RuleActivityStatusCode represents the list of rule activity status: ACTIVE | INACTIVE
export enum RuleActivityStatusCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Active [1] 
    ACTIVE = 1,

    // Inactive [2] 
    INACTIVE = 2,

}

// Return list of RuleActivityStatusCode values and their display names
export function GetRuleActivityStatusCodes() : Tuple<RuleActivityStatusCode, string>[] {
	let result : Tuple<RuleActivityStatusCode, string>[] = [];
    
	result.push(new Tuple<RuleActivityStatusCode, string>(RuleActivityStatusCode.ACTIVE, 'RuleActivityStatusCode.ACTIVE'))
	result.push(new Tuple<RuleActivityStatusCode, string>(RuleActivityStatusCode.INACTIVE, 'RuleActivityStatusCode.INACTIVE'))
	
    return result;
}

// Return map of RuleActivityStatusCode values and their display names
export function MapRuleActivityStatusCodes() : Map<RuleActivityStatusCode, string> {
    let result = new Map<RuleActivityStatusCode, string>();
    result.set(RuleActivityStatusCode.UNDEFINED, 'Undefined');
	result.set(RuleActivityStatusCode.ACTIVE, 'Active');
	result.set(RuleActivityStatusCode.INACTIVE, 'Inactive');
	
    return result;
}
