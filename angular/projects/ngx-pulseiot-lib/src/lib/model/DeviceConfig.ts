
import { DevicesAtRiskConfig } from './DevicesAtRiskConfig';
import { DeviceScoreConfig } from './DeviceScoreConfig';

import { NewDevicesAtRiskConfig, NewDeviceScoreConfig } from '.';

// DeviceConfig is a set of device related configurations
export class DeviceConfig {

	// devices at risk configuration 
	public devicesAtRiskConfig: DevicesAtRiskConfig;

	// device score configurations 
	public deviceScoreConfig: DeviceScoreConfig;

    constructor(devicesAtRiskConfig?: DevicesAtRiskConfig, deviceScoreConfig?: DeviceScoreConfig) { 
        if (devicesAtRiskConfig !== undefined) { this.devicesAtRiskConfig = devicesAtRiskConfig; }
        if (deviceScoreConfig !== undefined) { this.deviceScoreConfig = deviceScoreConfig; }
    }

}

// New empty instance
export function NewDeviceConfig() : DeviceConfig {
	let result : DeviceConfig = new DeviceConfig();
	result.devicesAtRiskConfig = NewDevicesAtRiskConfig();
	result.deviceScoreConfig = NewDeviceScoreConfig();
	return result;
}


