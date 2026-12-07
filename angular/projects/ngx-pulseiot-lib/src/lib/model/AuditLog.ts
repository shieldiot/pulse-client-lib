
import { UserTypeCode } from './UserTypeCode';
import { BaseEntity } from './BaseEntity';

// AuditLog entity is a log entry in the audit log to track users / service account actions
export class AuditLog extends BaseEntity {

	// Account ID (empty if it is non-account entity) 
	public accountId: string;

	// User Id 
	public userId: string;

	// User type: UNDEFINED | SYSADMIN | USER | SERVICE_ACCOUNT 
	public userType: UserTypeCode;

	// Action that was performed 
	public action: string;

	// Item type 
	public itemType: string;

	// Item Id 
	public itemId: string;

	// Item Name 
	public itemName: string;

	// Item value before change [Json] 
	public beforeChange: string;

	// Item delta after change [Json] 
	public afterChange: string;

}

// New empty instance
export function NewAuditLog() : AuditLog {
	let result : AuditLog = new AuditLog();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.userId = '';
	result.userType = 0;
	result.action = '';
	result.itemType = '';
	result.itemId = '';
	result.itemName = '';
	result.beforeChange = '';
	result.afterChange = '';
	return result;
}


