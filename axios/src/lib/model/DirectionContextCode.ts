
import { Tuple } from '.';


// DirectionContextCode represents direction context: EVENT_LIST | DEVICE_LIST | EVENT_DETAILS | DEVICE_DETAILS
export enum DirectionContextCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Event list context [1] 
    EVENT_LIST = 1,

    // Device list context [2] 
    DEVICE_LIST = 2,

    // Event detailS context [3] 
    EVENT_DETAILS = 3,

    // Device detailS context [4] 
    DEVICE_DETAILS = 4,

}

// Return list of DirectionContextCode values and their display names
export function GetDirectionContextCodes() : Tuple<DirectionContextCode, string>[] {
	let result : Tuple<DirectionContextCode, string>[] = [];
    
	result.push(new Tuple<DirectionContextCode, string>(DirectionContextCode.EVENT_LIST, 'DirectionContextCode.EVENT_LIST'))
	result.push(new Tuple<DirectionContextCode, string>(DirectionContextCode.DEVICE_LIST, 'DirectionContextCode.DEVICE_LIST'))
	result.push(new Tuple<DirectionContextCode, string>(DirectionContextCode.EVENT_DETAILS, 'DirectionContextCode.EVENT_DETAILS'))
	result.push(new Tuple<DirectionContextCode, string>(DirectionContextCode.DEVICE_DETAILS, 'DirectionContextCode.DEVICE_DETAILS'))
	
    return result;
}

// Return map of DirectionContextCode values and their display names
export function MapDirectionContextCodes() : Map<DirectionContextCode, string> {
    let result = new Map<DirectionContextCode, string>();
    result.set(DirectionContextCode.UNDEFINED, 'Undefined');
	result.set(DirectionContextCode.EVENT_LIST, 'Event List');
	result.set(DirectionContextCode.DEVICE_LIST, 'Device List');
	result.set(DirectionContextCode.EVENT_DETAILS, 'Event Details');
	result.set(DirectionContextCode.DEVICE_DETAILS, 'Device Details');
	
    return result;
}
