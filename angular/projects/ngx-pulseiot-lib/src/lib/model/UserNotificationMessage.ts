
import { BaseEntity } from './BaseEntity';

// UserNotificationMessage represents a notification assigned to a user
export class UserNotificationMessage extends BaseEntity {

	// FK to notification_message.id 
	public notificationId: string;

	// FK to users.id 
	public userId: string;

	// default false 
	public isRead: boolean;

	// When the user acknowledged it 
	public readAt: number;

}

// New empty instance
export function NewUserNotificationMessage() : UserNotificationMessage {
	let result : UserNotificationMessage = new UserNotificationMessage();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.notificationId = '';
	result.userId = '';
	result.isRead = false;
	result.readAt = 0;
	return result;
}


