
import { Tuple } from '.';


// InsightSourceCode represents the list of insight sources: USAGE | EVENT | ALERT
export enum InsightSourceCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Inactive (muted) insight [1] 
    USAGE = 1,

    // Pending insight (not visible yet - for testing only) [2] 
    EVENT = 2,

    // Active insight [3] 
    ALERT = 3,

}

// Return list of InsightSourceCode values and their display names
export function GetInsightSourceCodes() : Tuple<InsightSourceCode, string>[] {
	let result : Tuple<InsightSourceCode, string>[] = [];
    
	result.push(new Tuple<InsightSourceCode, string>(InsightSourceCode.USAGE, 'InsightSourceCode.USAGE'))
	result.push(new Tuple<InsightSourceCode, string>(InsightSourceCode.EVENT, 'InsightSourceCode.EVENT'))
	result.push(new Tuple<InsightSourceCode, string>(InsightSourceCode.ALERT, 'InsightSourceCode.ALERT'))
	
    return result;
}

// Return map of InsightSourceCode values and their display names
export function MapInsightSourceCodes() : Map<InsightSourceCode, string> {
    let result = new Map<InsightSourceCode, string>();
    result.set(InsightSourceCode.UNDEFINED, 'Undefined');
	result.set(InsightSourceCode.USAGE, 'Usage');
	result.set(InsightSourceCode.EVENT, 'Event');
	result.set(InsightSourceCode.ALERT, 'Alert');
	
    return result;
}
