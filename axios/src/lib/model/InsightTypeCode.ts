
import { Tuple } from '.';


// InsightTypeCode represents the list of insights types: EVENTS | STATISTICS | AI_BASED
export enum InsightTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Event Group insight [1] 
    EVENTS = 2,

    // Statistical insight [2] 
    STATISTICS = 2,

    // AI/ML-based insight [3] 
    AI_BASED = 3,

}

// Return list of InsightTypeCode values and their display names
export function GetInsightTypeCodes() : Tuple<InsightTypeCode, string>[] {
	let result : Tuple<InsightTypeCode, string>[] = [];
    
	result.push(new Tuple<InsightTypeCode, string>(InsightTypeCode.EVENTS, 'InsightTypeCode.EVENTS'))
	result.push(new Tuple<InsightTypeCode, string>(InsightTypeCode.STATISTICS, 'InsightTypeCode.STATISTICS'))
	result.push(new Tuple<InsightTypeCode, string>(InsightTypeCode.AI_BASED, 'InsightTypeCode.AI_BASED'))
	
    return result;
}

// Return map of InsightTypeCode values and their display names
export function MapInsightTypeCodes() : Map<InsightTypeCode, string> {
    let result = new Map<InsightTypeCode, string>();
    result.set(InsightTypeCode.UNDEFINED, 'Undefined');
	result.set(InsightTypeCode.EVENTS, 'Events');
	result.set(InsightTypeCode.STATISTICS, 'Statistics');
	result.set(InsightTypeCode.AI_BASED, 'Ai Based');
	
    return result;
}
