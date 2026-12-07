
import { Tuple } from '.';


// OperatorCode represents the list of query operations: EQ | NEQ | GT | GTE | LT | LTE | IN | NOTIN | RANGE | LIKE | CONTAINS | NOTCONTAINS
export enum OperatorCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Equal (=) [1] 
    EQ = 1,

    // Not Equal (!=) [2] 
    NEQ = 2,

    // Greater than (>) [3] 
    GT = 3,

    // Greater or equal (>=) [4] 
    GTE = 4,

    // Less than (<) [5] 
    LT = 5,

    // Less or equal (<=) [6] 
    LTE = 6,

    // Included in (*) [7] 
    IN = 7,

    // Not included in (-) [8] 
    NOTIN = 8,

    // In range (#) [9] 
    RANGE = 9,

    // Like (~) [10] 
    LIKE = 10,

    // Contains (@) [11] 
    CONTAINS = 11,

    // Not contains (!@) [12] 
    NOTCONTAINS = 12,

}

// Return list of OperatorCode values and their display names
export function GetOperatorCodes() : Tuple<OperatorCode, string>[] {
	let result : Tuple<OperatorCode, string>[] = [];
    
	result.push(new Tuple<OperatorCode, string>(OperatorCode.EQ, 'OperatorCode.EQ'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.NEQ, 'OperatorCode.NEQ'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.GT, 'OperatorCode.GT'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.GTE, 'OperatorCode.GTE'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.LT, 'OperatorCode.LT'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.LTE, 'OperatorCode.LTE'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.IN, 'OperatorCode.IN'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.NOTIN, 'OperatorCode.NOTIN'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.RANGE, 'OperatorCode.RANGE'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.LIKE, 'OperatorCode.LIKE'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.CONTAINS, 'OperatorCode.CONTAINS'))
	result.push(new Tuple<OperatorCode, string>(OperatorCode.NOTCONTAINS, 'OperatorCode.NOTCONTAINS'))
	
    return result;
}

// Return map of OperatorCode values and their display names
export function MapOperatorCodes() : Map<OperatorCode, string> {
    let result = new Map<OperatorCode, string>();
    result.set(OperatorCode.UNDEFINED, 'Undefined');
	result.set(OperatorCode.EQ, 'Eq');
	result.set(OperatorCode.NEQ, 'Neq');
	result.set(OperatorCode.GT, 'Gt');
	result.set(OperatorCode.GTE, 'Gte');
	result.set(OperatorCode.LT, 'Lt');
	result.set(OperatorCode.LTE, 'Lte');
	result.set(OperatorCode.IN, 'In');
	result.set(OperatorCode.NOTIN, 'Notin');
	result.set(OperatorCode.RANGE, 'Range');
	result.set(OperatorCode.LIKE, 'Like');
	result.set(OperatorCode.CONTAINS, 'Contains');
	result.set(OperatorCode.NOTCONTAINS, 'Notcontains');
	
    return result;
}
