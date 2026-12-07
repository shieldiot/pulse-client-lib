
import { Tuple } from '.';


// BoolTypeCode represents boolean values: UNDEFINED | FALSE | TRUE
export enum BoolTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // False [1] 
    FALSE = 1,

    // True [2] 
    TRUE = 2,

}

// Return list of BoolTypeCode values and their display names
export function GetBoolTypeCodes() : Tuple<BoolTypeCode, string>[] {
	let result : Tuple<BoolTypeCode, string>[] = [];
    
	result.push(new Tuple<BoolTypeCode, string>(BoolTypeCode.FALSE, 'BoolTypeCode.FALSE'))
	result.push(new Tuple<BoolTypeCode, string>(BoolTypeCode.TRUE, 'BoolTypeCode.TRUE'))
	
    return result;
}

// Return map of BoolTypeCode values and their display names
export function MapBoolTypeCodes() : Map<BoolTypeCode, string> {
    let result = new Map<BoolTypeCode, string>();
    result.set(BoolTypeCode.UNDEFINED, 'Undefined');
	result.set(BoolTypeCode.FALSE, 'False');
	result.set(BoolTypeCode.TRUE, 'True');
	
    return result;
}
