
import { Tuple } from '.';


// PrivateTopologyChangeCode represents a structural change of a private topology item compared with the baseline days: NEW | GONE | ROLE_CHANGED
export enum PrivateTopologyChangeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Present on the selected day and on none of the baseline days [1] 
    NEW = 1,

    // Absent on the selected day and present on at least half of the baseline days [2] 
    GONE = 2,

    // Endpoint present on both sides with a different role on the selected day [3] 
    ROLE_CHANGED = 3,

}

// Return list of PrivateTopologyChangeCode values and their display names
export function GetPrivateTopologyChangeCodes() : Tuple<PrivateTopologyChangeCode, string>[] {
	let result : Tuple<PrivateTopologyChangeCode, string>[] = [];
    
	result.push(new Tuple<PrivateTopologyChangeCode, string>(PrivateTopologyChangeCode.NEW, 'PrivateTopologyChangeCode.NEW'))
	result.push(new Tuple<PrivateTopologyChangeCode, string>(PrivateTopologyChangeCode.GONE, 'PrivateTopologyChangeCode.GONE'))
	result.push(new Tuple<PrivateTopologyChangeCode, string>(PrivateTopologyChangeCode.ROLE_CHANGED, 'PrivateTopologyChangeCode.ROLE_CHANGED'))
	
    return result;
}

// Return map of PrivateTopologyChangeCode values and their display names
export function MapPrivateTopologyChangeCodes() : Map<PrivateTopologyChangeCode, string> {
    let result = new Map<PrivateTopologyChangeCode, string>();
    result.set(PrivateTopologyChangeCode.UNDEFINED, 'Undefined');
	result.set(PrivateTopologyChangeCode.NEW, 'New');
	result.set(PrivateTopologyChangeCode.GONE, 'Gone');
	result.set(PrivateTopologyChangeCode.ROLE_CHANGED, 'Role Changed');
	
    return result;
}
