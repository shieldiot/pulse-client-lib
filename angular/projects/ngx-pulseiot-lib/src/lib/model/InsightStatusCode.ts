
import { Tuple } from '.';


// InsightStatusCode represents the list of insight statuses: INACTIVE | PENDING | ACTIVE
export enum InsightStatusCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Inactive (muted) insight [1] 
    INACTIVE = 1,

    // Pending insight (not visible yet - for testing only) [2] 
    PENDING = 2,

    // Active insight [3] 
    ACTIVE = 3,

}

// Return list of InsightStatusCode values and their display names
export function GetInsightStatusCodes() : Tuple<InsightStatusCode, string>[] {
	let result : Tuple<InsightStatusCode, string>[] = [];
    
	result.push(new Tuple<InsightStatusCode, string>(InsightStatusCode.INACTIVE, 'InsightStatusCode.INACTIVE'))
	result.push(new Tuple<InsightStatusCode, string>(InsightStatusCode.PENDING, 'InsightStatusCode.PENDING'))
	result.push(new Tuple<InsightStatusCode, string>(InsightStatusCode.ACTIVE, 'InsightStatusCode.ACTIVE'))
	
    return result;
}

// Return map of InsightStatusCode values and their display names
export function MapInsightStatusCodes() : Map<InsightStatusCode, string> {
    let result = new Map<InsightStatusCode, string>();
    result.set(InsightStatusCode.UNDEFINED, 'Undefined');
	result.set(InsightStatusCode.INACTIVE, 'Inactive');
	result.set(InsightStatusCode.PENDING, 'Pending');
	result.set(InsightStatusCode.ACTIVE, 'Active');
	
    return result;
}
