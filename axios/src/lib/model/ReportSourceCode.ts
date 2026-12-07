
import { Tuple } from '.';


// ReportSourceCode represents the sources (indices) of report data: ONDEMAND | PERIODIC
export enum ReportSourceCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // On demand report source - from API [1] 
    ONDEMAND = 1,

    // Periodic task report source [2] 
    PERIODIC = 2,

}

// Return list of ReportSourceCode values and their display names
export function GetReportSourceCodes() : Tuple<ReportSourceCode, string>[] {
	let result : Tuple<ReportSourceCode, string>[] = [];
    
	result.push(new Tuple<ReportSourceCode, string>(ReportSourceCode.ONDEMAND, 'ReportSourceCode.ONDEMAND'))
	result.push(new Tuple<ReportSourceCode, string>(ReportSourceCode.PERIODIC, 'ReportSourceCode.PERIODIC'))
	
    return result;
}

// Return map of ReportSourceCode values and their display names
export function MapReportSourceCodes() : Map<ReportSourceCode, string> {
    let result = new Map<ReportSourceCode, string>();
    result.set(ReportSourceCode.UNDEFINED, 'Undefined');
	result.set(ReportSourceCode.ONDEMAND, 'Ondemand');
	result.set(ReportSourceCode.PERIODIC, 'Periodic');
	
    return result;
}
