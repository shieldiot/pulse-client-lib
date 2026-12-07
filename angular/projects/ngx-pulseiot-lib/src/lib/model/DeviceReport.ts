
import { BaseEntity } from './BaseEntity';

// DeviceReport is a periodic (usually daily) snapshot on status of all devices, field createdOn indicates the snapshot time
export class DeviceReport extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// Total device count 
	public totalDevices: number;

	// Total active device count (where their last activity was up to TBD hours) 
	public activeDevices: number;

	// Total device at risk count (where their score is more than 30) 
	public devicesAtRisk: number;

	// Total affected device count: (where their distinct event count is more than 0) 
	public affectedDevices: number;

	// Distribution of devices at risk by type 
	public devicesAtRiskByType: Record<string,any>;

}

// New empty instance
export function NewDeviceReport() : DeviceReport {
	let result : DeviceReport = new DeviceReport();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.totalDevices = 0;
	result.activeDevices = 0;
	result.devicesAtRisk = 0;
	result.affectedDevices = 0;
	return result;
}


