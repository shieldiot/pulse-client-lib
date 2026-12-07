
import { Device } from './Device';
import { Event } from './Event';

import { NewGeoData, NewDevice } from '.';

// EventWithDevice entity is an event with the device info (for display onlY)
export class EventWithDevice extends Event {

	// Device attached to the event 
	public device: Device;

}

// New empty instance
export function NewEventWithDevice() : EventWithDevice {
	let result : EventWithDevice = new EventWithDevice();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.accountId = '';
	result.streamId = '';
	result.deviceId = '';
	result.alertId = '';
	result.flowId = 0;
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
	result.occurrences = [];
	result.trafficDirection = 0;
	result.confidenceScore = 0;
	result.occurrencesCount = 0;
	result.indicators = [];
	result.source = '';
	result.srcPort = 0;
	result.dstPort = 0;
	result.device = NewDevice();
	return result;
}


