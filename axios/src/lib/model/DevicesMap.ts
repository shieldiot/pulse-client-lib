
import { DeviceNode } from './DeviceNode';
import { MapBounds } from './MapBounds';

import { NewMapBounds } from '.';

// DevicesMap is a data structure representing a list of device nodes and map bounds
export class DevicesMap {

	// List of device nodes 
	public deviceNodes: DeviceNode[];

	// map bounds 
	public mapBounds: MapBounds;

    constructor(deviceNodes?: DeviceNode[], mapBounds?: MapBounds) { 
        if (deviceNodes !== undefined) { this.deviceNodes = deviceNodes; }
        if (mapBounds !== undefined) { this.mapBounds = mapBounds; }
    }

}

// New empty instance
export function NewDevicesMap() : DevicesMap {
	let result : DevicesMap = new DevicesMap();
	result.deviceNodes = [];
	result.mapBounds = NewMapBounds();
	return result;
}


