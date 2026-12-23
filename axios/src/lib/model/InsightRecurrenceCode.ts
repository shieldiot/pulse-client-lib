
import { Tuple } from '.';


// InsightRecurrenceCode represents how an insight relates to earlier reports of the same finding: NEW | RECURRING | REAPPEARED
export enum InsightRecurrenceCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // First report of the finding [1] 
    NEW = 1,

    // The finding was already reported [2] 
    RECURRING = 2,

    // The finding was deleted and is shown again [3] 
    REAPPEARED = 3,

}

// Return list of InsightRecurrenceCode values and their display names
export function GetInsightRecurrenceCodes() : Tuple<InsightRecurrenceCode, string>[] {
	let result : Tuple<InsightRecurrenceCode, string>[] = [];
    
	result.push(new Tuple<InsightRecurrenceCode, string>(InsightRecurrenceCode.NEW, 'InsightRecurrenceCode.NEW'))
	result.push(new Tuple<InsightRecurrenceCode, string>(InsightRecurrenceCode.RECURRING, 'InsightRecurrenceCode.RECURRING'))
	result.push(new Tuple<InsightRecurrenceCode, string>(InsightRecurrenceCode.REAPPEARED, 'InsightRecurrenceCode.REAPPEARED'))
	
    return result;
}

// Return map of InsightRecurrenceCode values and their display names
export function MapInsightRecurrenceCodes() : Map<InsightRecurrenceCode, string> {
    let result = new Map<InsightRecurrenceCode, string>();
    result.set(InsightRecurrenceCode.UNDEFINED, 'Undefined');
	result.set(InsightRecurrenceCode.NEW, 'New');
	result.set(InsightRecurrenceCode.RECURRING, 'Recurring');
	result.set(InsightRecurrenceCode.REAPPEARED, 'Reappeared');
	
    return result;
}
