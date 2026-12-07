
import { Tuple } from '.';


// NetworkMapTypeCode represents the types of network maps: TOP_DEVICES | TOP_MALICIOUS_IPS | NETWORK
export enum NetworkMapTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Top devices network map [1] 
    TOP_DEVICES = 1,

    // Top malicious IP network map [2] 
    TOP_MALICIOUS_IPS = 2,

    // Network devices network map [3] 
    NETWORK = 3,

}

// Return list of NetworkMapTypeCode values and their display names
export function GetNetworkMapTypeCodes() : Tuple<NetworkMapTypeCode, string>[] {
	let result : Tuple<NetworkMapTypeCode, string>[] = [];
    
	result.push(new Tuple<NetworkMapTypeCode, string>(NetworkMapTypeCode.TOP_DEVICES, 'NetworkMapTypeCode.TOP_DEVICES'))
	result.push(new Tuple<NetworkMapTypeCode, string>(NetworkMapTypeCode.TOP_MALICIOUS_IPS, 'NetworkMapTypeCode.TOP_MALICIOUS_IPS'))
	result.push(new Tuple<NetworkMapTypeCode, string>(NetworkMapTypeCode.NETWORK, 'NetworkMapTypeCode.NETWORK'))
	
    return result;
}

// Return map of NetworkMapTypeCode values and their display names
export function MapNetworkMapTypeCodes() : Map<NetworkMapTypeCode, string> {
    let result = new Map<NetworkMapTypeCode, string>();
    result.set(NetworkMapTypeCode.UNDEFINED, 'Undefined');
	result.set(NetworkMapTypeCode.TOP_DEVICES, 'Top Devices');
	result.set(NetworkMapTypeCode.TOP_MALICIOUS_IPS, 'Top Malicious Ips');
	result.set(NetworkMapTypeCode.NETWORK, 'Network');
	
    return result;
}
