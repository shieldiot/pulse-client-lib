
import { Tuple } from '.';


// DeviceStatusCode represents the list of device status: PENDING | ACTIVE | INACTIVE
export enum DeviceStatusCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Device is registered and pending verification [1] 
    PENDING = 1,

    // Device is registered and active [2] 
    ACTIVE = 2,

    // Device is registered and inactive [3] 
    INACTIVE = 3,

    // Device is registered and blocked [4] 
    BLOCKED = 4,

}

// Return list of DeviceStatusCode values and their display names
export function GetDeviceStatusCodes() : Tuple<DeviceStatusCode, string>[] {
	let result : Tuple<DeviceStatusCode, string>[] = [];
    
	result.push(new Tuple<DeviceStatusCode, string>(DeviceStatusCode.PENDING, 'DeviceStatusCode.PENDING'))
	result.push(new Tuple<DeviceStatusCode, string>(DeviceStatusCode.ACTIVE, 'DeviceStatusCode.ACTIVE'))
	result.push(new Tuple<DeviceStatusCode, string>(DeviceStatusCode.INACTIVE, 'DeviceStatusCode.INACTIVE'))
	result.push(new Tuple<DeviceStatusCode, string>(DeviceStatusCode.BLOCKED, 'DeviceStatusCode.BLOCKED'))
	
    return result;
}

// Return map of DeviceStatusCode values and their display names
export function MapDeviceStatusCodes() : Map<DeviceStatusCode, string> {
    let result = new Map<DeviceStatusCode, string>();
    result.set(DeviceStatusCode.UNDEFINED, 'Undefined');
	result.set(DeviceStatusCode.PENDING, 'Pending');
	result.set(DeviceStatusCode.ACTIVE, 'Active');
	result.set(DeviceStatusCode.INACTIVE, 'Inactive');
	result.set(DeviceStatusCode.BLOCKED, 'Blocked');
	
    return result;
}
