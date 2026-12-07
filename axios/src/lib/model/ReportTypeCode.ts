
import { Tuple } from '.';


// ReportTypeCode represents the list of report types: COMPLIANCE | DEVICES | EVENTS ...
export enum ReportTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Compliance report [1] 
    COMPLIANCE = 1,

    // Devices report [2] 
    DEVICES = 2,

    // Events report [3] 
    EVENTS = 3,

    // Mail digest [4] 
    MAIL_DIGEST = 4,

    // Insights report [5] 
    INSIGHTS = 5,

}

// Return list of ReportTypeCode values and their display names
export function GetReportTypeCodes() : Tuple<ReportTypeCode, string>[] {
	let result : Tuple<ReportTypeCode, string>[] = [];
    
	result.push(new Tuple<ReportTypeCode, string>(ReportTypeCode.COMPLIANCE, 'ReportTypeCode.COMPLIANCE'))
	result.push(new Tuple<ReportTypeCode, string>(ReportTypeCode.DEVICES, 'ReportTypeCode.DEVICES'))
	result.push(new Tuple<ReportTypeCode, string>(ReportTypeCode.EVENTS, 'ReportTypeCode.EVENTS'))
	result.push(new Tuple<ReportTypeCode, string>(ReportTypeCode.MAIL_DIGEST, 'ReportTypeCode.MAIL_DIGEST'))
	result.push(new Tuple<ReportTypeCode, string>(ReportTypeCode.INSIGHTS, 'ReportTypeCode.INSIGHTS'))
	
    return result;
}

// Return map of ReportTypeCode values and their display names
export function MapReportTypeCodes() : Map<ReportTypeCode, string> {
    let result = new Map<ReportTypeCode, string>();
    result.set(ReportTypeCode.UNDEFINED, 'Undefined');
	result.set(ReportTypeCode.COMPLIANCE, 'Compliance');
	result.set(ReportTypeCode.DEVICES, 'Devices');
	result.set(ReportTypeCode.EVENTS, 'Events');
	result.set(ReportTypeCode.MAIL_DIGEST, 'Mail Digest');
	result.set(ReportTypeCode.INSIGHTS, 'Insights');
	
    return result;
}
