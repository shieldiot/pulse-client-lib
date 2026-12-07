
import { Tuple } from '.';


// FeatureCode represents the list of features: EVENTS_EXPORT
export enum FeatureCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Events export [1] 
    EVENTS_EXPORT = 1,

    // Event source files [2] 
    EVENT_SOURCE_FILES = 2,

    // Event preventive actions [3] 
    EVENT_ACTION = 3,

    // Devices export [4] 
    DEVICES_EXPORT = 4,

    // Device network map [5] 
    DEVICE_NETWORK_MAP = 5,

    // Device preventive actions [6] 
    DEVICE_ACTIONS = 6,

    // Network map [7] 
    NETWORK_MAP = 7,

    // Compliance report [8] 
    COMPLIANCE_REPORTS = 8,

    // User defined rules [9] 
    CUSTOM_RULES = 9,

    // Integrations [10] 
    INTEGRATIONS = 10,

    // General upgrade button [11] 
    GENERAL_UPGRADE = 11,

    // Enable add/delete device actions [12] 
    ADD_DELETE_DEVICE = 12,

    // AI based insights [13] 
    ADVANCED_INSIGHTS = 13,

    // Network topology [14] 
    NETWORK_TOPOLOGY = 14,

    // Private network AI query builder [15] 
    PRIVATE_NETWORK_AI_QUERY = 15,

}

// Return list of FeatureCode values and their display names
export function GetFeatureCodes() : Tuple<FeatureCode, string>[] {
	let result : Tuple<FeatureCode, string>[] = [];
    
	result.push(new Tuple<FeatureCode, string>(FeatureCode.EVENTS_EXPORT, 'FeatureCode.EVENTS_EXPORT'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.EVENT_SOURCE_FILES, 'FeatureCode.EVENT_SOURCE_FILES'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.EVENT_ACTION, 'FeatureCode.EVENT_ACTION'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.DEVICES_EXPORT, 'FeatureCode.DEVICES_EXPORT'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.DEVICE_NETWORK_MAP, 'FeatureCode.DEVICE_NETWORK_MAP'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.DEVICE_ACTIONS, 'FeatureCode.DEVICE_ACTIONS'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.NETWORK_MAP, 'FeatureCode.NETWORK_MAP'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.COMPLIANCE_REPORTS, 'FeatureCode.COMPLIANCE_REPORTS'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.CUSTOM_RULES, 'FeatureCode.CUSTOM_RULES'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.INTEGRATIONS, 'FeatureCode.INTEGRATIONS'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.GENERAL_UPGRADE, 'FeatureCode.GENERAL_UPGRADE'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.ADD_DELETE_DEVICE, 'FeatureCode.ADD_DELETE_DEVICE'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.ADVANCED_INSIGHTS, 'FeatureCode.ADVANCED_INSIGHTS'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.NETWORK_TOPOLOGY, 'FeatureCode.NETWORK_TOPOLOGY'))
	result.push(new Tuple<FeatureCode, string>(FeatureCode.PRIVATE_NETWORK_AI_QUERY, 'FeatureCode.PRIVATE_NETWORK_AI_QUERY'))
	
    return result;
}

// Return map of FeatureCode values and their display names
export function MapFeatureCodes() : Map<FeatureCode, string> {
    let result = new Map<FeatureCode, string>();
    result.set(FeatureCode.UNDEFINED, 'Undefined');
	result.set(FeatureCode.EVENTS_EXPORT, 'Events Export');
	result.set(FeatureCode.EVENT_SOURCE_FILES, 'Event Source Files');
	result.set(FeatureCode.EVENT_ACTION, 'Event Action');
	result.set(FeatureCode.DEVICES_EXPORT, 'Devices Export');
	result.set(FeatureCode.DEVICE_NETWORK_MAP, 'Device Network Map');
	result.set(FeatureCode.DEVICE_ACTIONS, 'Device Actions');
	result.set(FeatureCode.NETWORK_MAP, 'Network Map');
	result.set(FeatureCode.COMPLIANCE_REPORTS, 'Compliance Reports');
	result.set(FeatureCode.CUSTOM_RULES, 'Custom Rules');
	result.set(FeatureCode.INTEGRATIONS, 'Integrations');
	result.set(FeatureCode.GENERAL_UPGRADE, 'General Upgrade');
	result.set(FeatureCode.ADD_DELETE_DEVICE, 'Add Delete Device');
	result.set(FeatureCode.ADVANCED_INSIGHTS, 'Advanced Insights');
	result.set(FeatureCode.NETWORK_TOPOLOGY, 'Network Topology');
	result.set(FeatureCode.PRIVATE_NETWORK_AI_QUERY, 'Private Network Ai Query');
	
    return result;
}
