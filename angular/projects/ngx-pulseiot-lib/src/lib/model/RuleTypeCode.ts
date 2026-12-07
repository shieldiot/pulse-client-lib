
import { Tuple } from '.';


// RuleTypeCode represents the sources (engines) of rules: SUSPICIOUS_IP | STATIC | ANOMALY | IDS ...
export enum RuleTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Suspicious IP based on IP reputation engine [1] 
    SUSPICIOUS_IP = 1,

    // Static rule based on deterministic rule engine [2] 
    STATIC = 2,

    // Rule based on anomaly detection and classification [3] 
    ANOMALY = 3,

    // IDS Rule based on IDS engine [4] 
    IDS = 4,

}

// Return list of RuleTypeCode values and their display names
export function GetRuleTypeCodes() : Tuple<RuleTypeCode, string>[] {
	let result : Tuple<RuleTypeCode, string>[] = [];
    
	result.push(new Tuple<RuleTypeCode, string>(RuleTypeCode.SUSPICIOUS_IP, 'RuleTypeCode.SUSPICIOUS_IP'))
	result.push(new Tuple<RuleTypeCode, string>(RuleTypeCode.STATIC, 'RuleTypeCode.STATIC'))
	result.push(new Tuple<RuleTypeCode, string>(RuleTypeCode.ANOMALY, 'RuleTypeCode.ANOMALY'))
	result.push(new Tuple<RuleTypeCode, string>(RuleTypeCode.IDS, 'RuleTypeCode.IDS'))
	
    return result;
}

// Return map of RuleTypeCode values and their display names
export function MapRuleTypeCodes() : Map<RuleTypeCode, string> {
    let result = new Map<RuleTypeCode, string>();
    result.set(RuleTypeCode.UNDEFINED, 'Undefined');
	result.set(RuleTypeCode.SUSPICIOUS_IP, 'Suspicious Ip');
	result.set(RuleTypeCode.STATIC, 'Static');
	result.set(RuleTypeCode.ANOMALY, 'Anomaly');
	result.set(RuleTypeCode.IDS, 'Ids');
	
    return result;
}
