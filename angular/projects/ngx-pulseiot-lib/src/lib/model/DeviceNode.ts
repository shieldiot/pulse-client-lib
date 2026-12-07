
import { DeviceTypeCode } from './DeviceTypeCode';
import { Location } from './Location';

import { NewLocation } from '.';

// DeviceNode model represents partial device's data for map
export class DeviceNode {

	// Device id 
	public deviceId: string;

	// Device name 
	public deviceName: string;

	// Device current security score 
	public score: number;

	// Device type: UNDEFINED | CONTROLLER | METER | SENSOR ... 
	public type: DeviceTypeCode;

	// Geo Location (WGS-84) 
	public location: Location;

    constructor(deviceId?: string, deviceName?: string, score?: number, type?: DeviceTypeCode, location?: Location) { 
        if (deviceId !== undefined) { this.deviceId = deviceId; }
        if (deviceName !== undefined) { this.deviceName = deviceName; }
        if (score !== undefined) { this.score = score; }
        if (type !== undefined) { this.type = type; }
        if (location !== undefined) { this.location = location; }
    }

}

// New empty instance
export function NewDeviceNode() : DeviceNode {
	let result : DeviceNode = new DeviceNode();
	result.deviceId = '';
	result.deviceName = '';
	result.score = 0;
	result.type = 0;
	result.location = NewLocation();
	return result;
}


