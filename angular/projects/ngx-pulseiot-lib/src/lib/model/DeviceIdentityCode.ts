
import { Tuple } from '.';


// DeviceIdentityCode represents the list of device Identity policy : AUTO | IP | IMSI | ICCID | MSISDN | IMEI | MAC
export enum DeviceIdentityCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Device Identity is provided by the system [1] 
    AUTO = 1,

    // Device Identity is based on static IP [2] 
    IP = 2,

    // Device Identity is based on Subscriber ID - IMSI [3] 
    IMSI = 3,

    // Device Identity is based on IccId [4] 
    ICCID = 4,

    // Device Identity is based on msisdn [5] 
    MSISDN = 5,

    // Device Identity is based on Equipment ID - IMEI [6] 
    IMEI = 6,

    // Device Identity is based on MAC address [7] 
    MAC = 7,

}

// Return list of DeviceIdentityCode values and their display names
export function GetDeviceIdentityCodes() : Tuple<DeviceIdentityCode, string>[] {
	let result : Tuple<DeviceIdentityCode, string>[] = [];
    
	result.push(new Tuple<DeviceIdentityCode, string>(DeviceIdentityCode.AUTO, 'DeviceIdentityCode.AUTO'))
	result.push(new Tuple<DeviceIdentityCode, string>(DeviceIdentityCode.IP, 'DeviceIdentityCode.IP'))
	result.push(new Tuple<DeviceIdentityCode, string>(DeviceIdentityCode.IMSI, 'DeviceIdentityCode.IMSI'))
	result.push(new Tuple<DeviceIdentityCode, string>(DeviceIdentityCode.ICCID, 'DeviceIdentityCode.ICCID'))
	result.push(new Tuple<DeviceIdentityCode, string>(DeviceIdentityCode.MSISDN, 'DeviceIdentityCode.MSISDN'))
	result.push(new Tuple<DeviceIdentityCode, string>(DeviceIdentityCode.IMEI, 'DeviceIdentityCode.IMEI'))
	result.push(new Tuple<DeviceIdentityCode, string>(DeviceIdentityCode.MAC, 'DeviceIdentityCode.MAC'))
	
    return result;
}

// Return map of DeviceIdentityCode values and their display names
export function MapDeviceIdentityCodes() : Map<DeviceIdentityCode, string> {
    let result = new Map<DeviceIdentityCode, string>();
    result.set(DeviceIdentityCode.UNDEFINED, 'Undefined');
	result.set(DeviceIdentityCode.AUTO, 'Auto');
	result.set(DeviceIdentityCode.IP, 'Ip');
	result.set(DeviceIdentityCode.IMSI, 'Imsi');
	result.set(DeviceIdentityCode.ICCID, 'Iccid');
	result.set(DeviceIdentityCode.MSISDN, 'Msisdn');
	result.set(DeviceIdentityCode.IMEI, 'Imei');
	result.set(DeviceIdentityCode.MAC, 'Mac');
	
    return result;
}
