
import { NotificationTypeCode } from './NotificationTypeCode';

// NotificationQueuePayload is the payload for notification messages sent over pub/sub
export class NotificationQueuePayload {

	// Account context 
	public accountId: string;

	// Human-readable message 
	public description: string;

	// URL path parts (e.g., ["console", "devices"]) 
	public actionParts: string[];

	// Notification category 
	public type: NotificationTypeCode;

	// Target users for this notification 
	public userIds: string[];

    constructor(accountId?: string, description?: string, actionParts?: string[], type?: NotificationTypeCode, userIds?: string[]) { 
        if (accountId !== undefined) { this.accountId = accountId; }
        if (description !== undefined) { this.description = description; }
        if (actionParts !== undefined) { this.actionParts = actionParts; }
        if (type !== undefined) { this.type = type; }
        if (userIds !== undefined) { this.userIds = userIds; }
    }

}

// New empty instance
export function NewNotificationQueuePayload() : NotificationQueuePayload {
	let result : NotificationQueuePayload = new NotificationQueuePayload();
	result.accountId = '';
	result.description = '';
	result.actionParts = [];
	result.type = 0;
	result.userIds = [];
	return result;
}


