
import { Tuple } from '.';


// DeviceActionCode represents device related preventive actions: REDIRECT | SUSPEND | THROTTLE ...
export enum DeviceActionCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Redirect device traffic [1] 
    REDIRECT = 1,

    // Suspend device [2] 
    SUSPEND = 2,

    // Throttle device traffic [3] 
    THROTTLE = 3,

    // Block specific IP [4] 
    BLOCK_IP = 4,

    // Unsuspend device [5] 
    UNSUSPEND = 5,

    // Unblock previously-blocked IP [6] 
    UNBLOCK_IP = 6,

}

// Return list of DeviceActionCode values and their display names
export function GetDeviceActionCodes() : Tuple<DeviceActionCode, string>[] {
	let result : Tuple<DeviceActionCode, string>[] = [];
    
	result.push(new Tuple<DeviceActionCode, string>(DeviceActionCode.REDIRECT, 'DeviceActionCode.REDIRECT'))
	result.push(new Tuple<DeviceActionCode, string>(DeviceActionCode.SUSPEND, 'DeviceActionCode.SUSPEND'))
	result.push(new Tuple<DeviceActionCode, string>(DeviceActionCode.THROTTLE, 'DeviceActionCode.THROTTLE'))
	result.push(new Tuple<DeviceActionCode, string>(DeviceActionCode.BLOCK_IP, 'DeviceActionCode.BLOCK_IP'))
	result.push(new Tuple<DeviceActionCode, string>(DeviceActionCode.UNSUSPEND, 'DeviceActionCode.UNSUSPEND'))
	result.push(new Tuple<DeviceActionCode, string>(DeviceActionCode.UNBLOCK_IP, 'DeviceActionCode.UNBLOCK_IP'))
	
    return result;
}

// Return map of DeviceActionCode values and their display names
export function MapDeviceActionCodes() : Map<DeviceActionCode, string> {
    let result = new Map<DeviceActionCode, string>();
    result.set(DeviceActionCode.UNDEFINED, 'Undefined');
	result.set(DeviceActionCode.REDIRECT, 'Redirect');
	result.set(DeviceActionCode.SUSPEND, 'Suspend');
	result.set(DeviceActionCode.THROTTLE, 'Throttle');
	result.set(DeviceActionCode.BLOCK_IP, 'Block Ip');
	result.set(DeviceActionCode.UNSUSPEND, 'Unsuspend');
	result.set(DeviceActionCode.UNBLOCK_IP, 'Unblock Ip');
	
    return result;
}
