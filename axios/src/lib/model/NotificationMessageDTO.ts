
import { NotificationMessage } from './NotificationMessage';

// NotificationMessageDTO is a UI DTO that combines NotificationMessage and UserNotificationMessage fields
export class NotificationMessageDTO extends NotificationMessage {

	// 
	public userId: string;

	// 
	public isRead: boolean;

	// 
	public readAt: number;

}

// New empty instance
export function NewNotificationMessageDTO() : NotificationMessageDTO {
	let result : NotificationMessageDTO = new NotificationMessageDTO();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.description = '';
	result.actionParts = [];
	result.type = 0;
	result.userId = '';
	result.isRead = false;
	result.readAt = 0;
	return result;
}


