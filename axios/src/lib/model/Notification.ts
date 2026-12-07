
import { BaseEntityEx } from './BaseEntityEx';
import { NotificationTypeCode } from './NotificationTypeCode';

// Notification represents a notification email
export class Notification extends BaseEntityEx {

	// Account id 
	public accountId: string;

	// Notification type: UNDEFINED | ACCOUNT_ONBOARDING | ACCOUNT_IS_READY 
	public notificationType: NotificationTypeCode;

}

// New empty instance
export function NewNotification() : Notification {
	let result : Notification = new Notification();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.accountId = '';
	result.notificationType = 0;
	return result;
}


