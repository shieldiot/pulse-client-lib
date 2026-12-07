
import { Tuple } from '.';


// CheckPointStateCode represents files checkpoint state: CREATED | INPROGRESS | COMPLETED ...
export enum CheckPointStateCode {

    // Checkpoint Created [0] 
    CREATED = 0,

    // Checkpoint in-progress [1] 
    INPROGRESS = 1,

    // Checkpoint Completed [2] 
    COMPLETED = 2,

}

// Return list of CheckPointStateCode values and their display names
export function GetCheckPointStateCodes() : Tuple<CheckPointStateCode, string>[] {
	let result : Tuple<CheckPointStateCode, string>[] = [];
    result.push(new Tuple<CheckPointStateCode, string>(CheckPointStateCode.CREATED, 'CheckPointStateCode.CREATED'))
	result.push(new Tuple<CheckPointStateCode, string>(CheckPointStateCode.INPROGRESS, 'CheckPointStateCode.INPROGRESS'))
	result.push(new Tuple<CheckPointStateCode, string>(CheckPointStateCode.COMPLETED, 'CheckPointStateCode.COMPLETED'))
	
    return result;
}

// Return map of CheckPointStateCode values and their display names
export function MapCheckPointStateCodes() : Map<CheckPointStateCode, string> {
    let result = new Map<CheckPointStateCode, string>();
    result.set(CheckPointStateCode.CREATED, 'Created');
	result.set(CheckPointStateCode.INPROGRESS, 'Inprogress');
	result.set(CheckPointStateCode.COMPLETED, 'Completed');
	
    return result;
}
