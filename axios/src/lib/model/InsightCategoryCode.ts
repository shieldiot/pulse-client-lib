
import { Tuple } from '.';


// InsightCategoryCode represents the kind of security problem an insight is about: C2 | EXFILTRATION | SCANNING | LATERAL_MOVEMENT | MALWARE_IDS | POLICY | TOPOLOGY_DRIFT | INFORMATIONAL | DNS | TRAFFIC_ANOMALY
export enum InsightCategoryCode {

    // Undefined (insight from before categories existed, or an unknown name) [0] 
    UNDEFINED = 0,

    // Command and control traffic [1] 
    C2 = 1,

    // Data exfiltration [2] 
    EXFILTRATION = 2,

    // Port or network scanning [3] 
    SCANNING = 3,

    // Lateral movement inside the network [4] 
    LATERAL_MOVEMENT = 4,

    // Malware detected by intrusion detection rules [5] 
    MALWARE_IDS = 5,

    // Policy violation [6] 
    POLICY = 6,

    // Change in the network topology [7] 
    TOPOLOGY_DRIFT = 7,

    // Informational, not a security problem [8] 
    INFORMATIONAL = 8,

    // DNS problem [9] 
    DNS = 9,

    // Unusual traffic volume [10] 
    TRAFFIC_ANOMALY = 10,

}

// Return list of InsightCategoryCode values and their display names
export function GetInsightCategoryCodes() : Tuple<InsightCategoryCode, string>[] {
	let result : Tuple<InsightCategoryCode, string>[] = [];
    
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.C2, 'InsightCategoryCode.C2'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.EXFILTRATION, 'InsightCategoryCode.EXFILTRATION'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.SCANNING, 'InsightCategoryCode.SCANNING'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.LATERAL_MOVEMENT, 'InsightCategoryCode.LATERAL_MOVEMENT'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.MALWARE_IDS, 'InsightCategoryCode.MALWARE_IDS'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.POLICY, 'InsightCategoryCode.POLICY'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.TOPOLOGY_DRIFT, 'InsightCategoryCode.TOPOLOGY_DRIFT'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.INFORMATIONAL, 'InsightCategoryCode.INFORMATIONAL'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.DNS, 'InsightCategoryCode.DNS'))
	result.push(new Tuple<InsightCategoryCode, string>(InsightCategoryCode.TRAFFIC_ANOMALY, 'InsightCategoryCode.TRAFFIC_ANOMALY'))
	
    return result;
}

// Return map of InsightCategoryCode values and their display names
export function MapInsightCategoryCodes() : Map<InsightCategoryCode, string> {
    let result = new Map<InsightCategoryCode, string>();
    result.set(InsightCategoryCode.UNDEFINED, 'Undefined');
	result.set(InsightCategoryCode.C2, 'C2');
	result.set(InsightCategoryCode.EXFILTRATION, 'Exfiltration');
	result.set(InsightCategoryCode.SCANNING, 'Scanning');
	result.set(InsightCategoryCode.LATERAL_MOVEMENT, 'Lateral Movement');
	result.set(InsightCategoryCode.MALWARE_IDS, 'Malware IDS');
	result.set(InsightCategoryCode.POLICY, 'Policy');
	result.set(InsightCategoryCode.TOPOLOGY_DRIFT, 'Topology Drift');
	result.set(InsightCategoryCode.INFORMATIONAL, 'Informational');
	result.set(InsightCategoryCode.DNS, 'DNS');
	result.set(InsightCategoryCode.TRAFFIC_ANOMALY, 'Traffic Anomaly');
	
    return result;
}
