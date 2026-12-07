
import { Device } from './Device';
import { Alert } from './Alert';

import { NewGeoData, NewDevice } from '.';

// AlertWithDevice entity is an alert with the device info (for display onlY)
export class AlertWithDevice extends Alert {

	// Device attached to the event 
	public device: Device;

}

// New empty instance
export function NewAlertWithDevice() : AlertWithDevice {
	let result : AlertWithDevice = new AlertWithDevice();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.accountId = '';
	result.streamId = '';
	result.deviceId = '';
	result.startTime = 0;
	result.endTime = 0;
	result.type = 0;
	result.severity = 0;
	result.score = 0;
	result.probability = 0;
	result.status = 0;
	result.ruleType = 0;
	result.ruleId = '';
	result.sourceIp = '';
	result.targetIp = '';
	result.targetLocation = NewGeoData();
	result.description = '';
	result.tags = [];
	result.labels = [];
	result.category = 0;
	result.recommendedAction = '';
	result.trafficDirection = 0;
	result.confidenceScore = 0;
	result.occurrencesCount = 0;
	result.device = NewDevice();
	return result;
}


