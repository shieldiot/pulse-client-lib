
import { Tuple } from '.';


// TimePeriodCode represents a code for a time period (e.g., Minute, Hour, Day).
export enum TimePeriodCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Minute [1] 
    MINUTE = 1,

    // Hour [2] 
    HOUR = 2,

    // Day [3] 
    DAY = 3,

    // Week [4] 
    WEEK = 4,

    // Month [5] 
    MONTH = 5,

}

// Return list of TimePeriodCode values and their display names
export function GetTimePeriodCodes() : Tuple<TimePeriodCode, string>[] {
	let result : Tuple<TimePeriodCode, string>[] = [];
    
	result.push(new Tuple<TimePeriodCode, string>(TimePeriodCode.MINUTE, 'TimePeriodCode.MINUTE'))
	result.push(new Tuple<TimePeriodCode, string>(TimePeriodCode.HOUR, 'TimePeriodCode.HOUR'))
	result.push(new Tuple<TimePeriodCode, string>(TimePeriodCode.DAY, 'TimePeriodCode.DAY'))
	result.push(new Tuple<TimePeriodCode, string>(TimePeriodCode.WEEK, 'TimePeriodCode.WEEK'))
	result.push(new Tuple<TimePeriodCode, string>(TimePeriodCode.MONTH, 'TimePeriodCode.MONTH'))
	
    return result;
}

// Return map of TimePeriodCode values and their display names
export function MapTimePeriodCodes() : Map<TimePeriodCode, string> {
    let result = new Map<TimePeriodCode, string>();
    result.set(TimePeriodCode.UNDEFINED, 'Undefined');
	result.set(TimePeriodCode.MINUTE, 'Minute');
	result.set(TimePeriodCode.HOUR, 'Hour');
	result.set(TimePeriodCode.DAY, 'Day');
	result.set(TimePeriodCode.WEEK, 'Week');
	result.set(TimePeriodCode.MONTH, 'Month');
	
    return result;
}
