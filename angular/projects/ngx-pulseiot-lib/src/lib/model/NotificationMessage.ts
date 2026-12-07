
import { NotificationTypeCode } from './NotificationTypeCode';
import { BaseEntity } from './BaseEntity';

// NotificationMessage represents a notification email
export class NotificationMessage extends BaseEntity {

	// Account ID related to the notification context 
	public accountId: string;

	// Human-readable message shown to the user 
	public description: string;

	// List of parts to build the action URL (e.g. ["console", "reports"]) 
	public actionParts: string[];

	// Type indicates the notification category, e.g. "report", "system", "device" 
	public type: NotificationTypeCode;

}

// New empty instance
export function NewNotificationMessage() : NotificationMessage {
	let result : NotificationMessage = new NotificationMessage();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.description = '';
	result.actionParts = [];
	result.type = 0;
	return result;
}


