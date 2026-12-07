
import { Tuple } from '.';


// DeviceCreationCode represents the list of device creation policy: UNDEFINED | NONE | IP | SID | EID
export enum DeviceCreationCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Do not create device [1] 
    NONE = 1,

    // Create Device based on static IP [2] 
    IP = 2,

    // Create Device based on Subscriber ID - IMSI [3] 
    SID = 3,

    // Create Device based on Equipment ID - IMEI [4] 
    EID = 4,

}

// Return list of DeviceCreationCode values and their display names
export function GetDeviceCreationCodes() : Tuple<DeviceCreationCode, string>[] {
	let result : Tuple<DeviceCreationCode, string>[] = [];
    
	result.push(new Tuple<DeviceCreationCode, string>(DeviceCreationCode.NONE, 'DeviceCreationCode.NONE'))
	result.push(new Tuple<DeviceCreationCode, string>(DeviceCreationCode.IP, 'DeviceCreationCode.IP'))
	result.push(new Tuple<DeviceCreationCode, string>(DeviceCreationCode.SID, 'DeviceCreationCode.SID'))
	result.push(new Tuple<DeviceCreationCode, string>(DeviceCreationCode.EID, 'DeviceCreationCode.EID'))
	
    return result;
}

// Return map of DeviceCreationCode values and their display names
export function MapDeviceCreationCodes() : Map<DeviceCreationCode, string> {
    let result = new Map<DeviceCreationCode, string>();
    result.set(DeviceCreationCode.UNDEFINED, 'Undefined');
	result.set(DeviceCreationCode.NONE, 'None');
	result.set(DeviceCreationCode.IP, 'Ip');
	result.set(DeviceCreationCode.SID, 'Sid');
	result.set(DeviceCreationCode.EID, 'Eid');
	
    return result;
}
