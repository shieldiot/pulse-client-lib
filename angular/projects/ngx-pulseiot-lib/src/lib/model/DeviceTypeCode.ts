
import { Tuple } from '.';


// DeviceTypeCode represents device types: CONTROLLER | METER | SENSOR | CAMERA | POS ...
export enum DeviceTypeCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Other (Unknown Device) [1] 
    OTHER = 1,

    // Industrial Controller [2] 
    CONTROLLER = 2,

    // General smart meter [3] 
    METER = 3,

    // General sensor [4] 
    SENSOR = 4,

    // General camera [5] 
    CAMERA = 5,

    // Point of sale [6] 
    POS = 6,

    // Pump [7] 
    PUMP = 7,

    // EV charging station' [8] 
    CHARGING_STATION = 8,

    // Smart lightning [9] 
    LIGHTNING = 9,

    // Temperature sensor [10] 
    TEMPERATURE_SENSOR = 10,

    // Air Quality sensor [11] 
    AIR_QUALITY_SENSOR = 11,

    // Valve [12] 
    VALVE = 12,

    // Gateway [13] 
    GATEWAY = 13,

    // ATM [14] 
    ATM = 14,

    // Car [15] 
    CAR = 15,

}

// Return list of DeviceTypeCode values and their display names
export function GetDeviceTypeCodes() : Tuple<DeviceTypeCode, string>[] {
	let result : Tuple<DeviceTypeCode, string>[] = [];
    
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.OTHER, 'DeviceTypeCode.OTHER'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.CONTROLLER, 'DeviceTypeCode.CONTROLLER'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.METER, 'DeviceTypeCode.METER'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.SENSOR, 'DeviceTypeCode.SENSOR'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.CAMERA, 'DeviceTypeCode.CAMERA'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.POS, 'DeviceTypeCode.POS'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.PUMP, 'DeviceTypeCode.PUMP'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.CHARGING_STATION, 'DeviceTypeCode.CHARGING_STATION'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.LIGHTNING, 'DeviceTypeCode.LIGHTNING'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.TEMPERATURE_SENSOR, 'DeviceTypeCode.TEMPERATURE_SENSOR'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.AIR_QUALITY_SENSOR, 'DeviceTypeCode.AIR_QUALITY_SENSOR'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.VALVE, 'DeviceTypeCode.VALVE'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.GATEWAY, 'DeviceTypeCode.GATEWAY'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.ATM, 'DeviceTypeCode.ATM'))
	result.push(new Tuple<DeviceTypeCode, string>(DeviceTypeCode.CAR, 'DeviceTypeCode.CAR'))
	
    return result;
}

// Return map of DeviceTypeCode values and their display names
export function MapDeviceTypeCodes() : Map<DeviceTypeCode, string> {
    let result = new Map<DeviceTypeCode, string>();
    result.set(DeviceTypeCode.UNDEFINED, 'Undefined');
	result.set(DeviceTypeCode.OTHER, 'Other');
	result.set(DeviceTypeCode.CONTROLLER, 'Controller');
	result.set(DeviceTypeCode.METER, 'Meter');
	result.set(DeviceTypeCode.SENSOR, 'Sensor');
	result.set(DeviceTypeCode.CAMERA, 'Camera');
	result.set(DeviceTypeCode.POS, 'Pos');
	result.set(DeviceTypeCode.PUMP, 'Pump');
	result.set(DeviceTypeCode.CHARGING_STATION, 'Charging Station');
	result.set(DeviceTypeCode.LIGHTNING, 'Lightning');
	result.set(DeviceTypeCode.TEMPERATURE_SENSOR, 'Temperature Sensor');
	result.set(DeviceTypeCode.AIR_QUALITY_SENSOR, 'Air Quality Sensor');
	result.set(DeviceTypeCode.VALVE, 'Valve');
	result.set(DeviceTypeCode.GATEWAY, 'Gateway');
	result.set(DeviceTypeCode.ATM, 'Atm');
	result.set(DeviceTypeCode.CAR, 'Car');
	
    return result;
}
