
import { Tuple } from '.';


// SeverityTypeCode represents the list of event severity levels: LOW | MEDIUM | HIGH | CRITICAL
export enum SeverityTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Low severity [1] 
    LOW = 1,

    // Medium severity [2] 
    MEDIUM = 2,

    // High severity [3] 
    HIGH = 3,

    // Critical severity [4] 
    CRITICAL = 4,

}

// Return list of SeverityTypeCode values and their display names
export function GetSeverityTypeCodes() : Tuple<SeverityTypeCode, string>[] {
	let result : Tuple<SeverityTypeCode, string>[] = [];
    
	result.push(new Tuple<SeverityTypeCode, string>(SeverityTypeCode.LOW, 'SeverityTypeCode.LOW'))
	result.push(new Tuple<SeverityTypeCode, string>(SeverityTypeCode.MEDIUM, 'SeverityTypeCode.MEDIUM'))
	result.push(new Tuple<SeverityTypeCode, string>(SeverityTypeCode.HIGH, 'SeverityTypeCode.HIGH'))
	result.push(new Tuple<SeverityTypeCode, string>(SeverityTypeCode.CRITICAL, 'SeverityTypeCode.CRITICAL'))
	
    return result;
}

// Return map of SeverityTypeCode values and their display names
export function MapSeverityTypeCodes() : Map<SeverityTypeCode, string> {
    let result = new Map<SeverityTypeCode, string>();
    result.set(SeverityTypeCode.UNDEFINED, 'Undefined');
	result.set(SeverityTypeCode.LOW, 'Low');
	result.set(SeverityTypeCode.MEDIUM, 'Medium');
	result.set(SeverityTypeCode.HIGH, 'High');
	result.set(SeverityTypeCode.CRITICAL, 'Critical');
	
    return result;
}
