
import { Event } from './Event';
import { Device } from './Device';

import { NewGeoData } from '.';

// DeviceWithEvents entity is device info with list of attached events
// This is for display only
export class DeviceWithEvents extends Device {

	// List of events 
	public events: Event[];

}

// New empty instance
export function NewDeviceWithEvents() : DeviceWithEvents {
	let result : DeviceWithEvents = new DeviceWithEvents();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.externalId = '';
	result.name = '';
	result.description = '';
	result.country = '';
	result.operator = '';
	result.type = 0;
	result.status = 0;
	result.lastActivity = 0;
	result.mac = '';
	result.ip = '';
	result.sid = '';
	result.eid = '';
	result.score = 0;
	result.tags = [];
	result.labels = [];
	result.eventCount = 0;
	result.actionApplied = 0;
	result.ActionAppliedBy = '';
	result.ActionAppliedOn = 0;
	result.simCards = [];
	result.address = NewGeoData();
	result.events = [];
	return result;
}


