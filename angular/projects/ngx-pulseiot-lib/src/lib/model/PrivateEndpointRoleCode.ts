
import { Tuple } from '.';


// PrivateEndpointRoleCode represents the role a private (non-fleet) endpoint plays towards the fleet devices: SERVER | PROBE | SERVER_PROBE
export enum PrivateEndpointRoleCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Fleet devices connect to the endpoint (listeners only) [1] 
    SERVER = 1,

    // The endpoint probes fleet devices (probe targets only) [2] 
    PROBE = 2,

    // The endpoint both serves and probes fleet devices [3] 
    SERVER_PROBE = 3,

}

// Return list of PrivateEndpointRoleCode values and their display names
export function GetPrivateEndpointRoleCodes() : Tuple<PrivateEndpointRoleCode, string>[] {
	let result : Tuple<PrivateEndpointRoleCode, string>[] = [];
    
	result.push(new Tuple<PrivateEndpointRoleCode, string>(PrivateEndpointRoleCode.SERVER, 'PrivateEndpointRoleCode.SERVER'))
	result.push(new Tuple<PrivateEndpointRoleCode, string>(PrivateEndpointRoleCode.PROBE, 'PrivateEndpointRoleCode.PROBE'))
	result.push(new Tuple<PrivateEndpointRoleCode, string>(PrivateEndpointRoleCode.SERVER_PROBE, 'PrivateEndpointRoleCode.SERVER_PROBE'))
	
    return result;
}

// Return map of PrivateEndpointRoleCode values and their display names
export function MapPrivateEndpointRoleCodes() : Map<PrivateEndpointRoleCode, string> {
    let result = new Map<PrivateEndpointRoleCode, string>();
    result.set(PrivateEndpointRoleCode.UNDEFINED, 'Undefined');
	result.set(PrivateEndpointRoleCode.SERVER, 'Server');
	result.set(PrivateEndpointRoleCode.PROBE, 'Probe');
	result.set(PrivateEndpointRoleCode.SERVER_PROBE, 'Server Probe');
	
    return result;
}
