
import { DeviceActionCode } from './DeviceActionCode';
import { BaseEntity } from './BaseEntity';

// Action entity is a user action applied on an event or device
export class Action extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// Event id (in case action was applied on an event) 
	public eventId: string;

	// Device id (in case action was applied on a device) 
	public deviceId: string;

	// Action type: UNDEFINED | REDIRECT | SUSPEND | BLOCK_IP ... 
	public type: DeviceActionCode;

	// User id who applied the action 
	public userId: string;

}

// New empty instance
export function NewAction() : Action {
	let result : Action = new Action();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.eventId = '';
	result.deviceId = '';
	result.type = 0;
	result.userId = '';
	return result;
}


