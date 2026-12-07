
import { UserTypeCode } from './UserTypeCode';
import { UserStatusCode } from './UserStatusCode';
import { Tuple } from './Tuple';
import { BaseEntityEx } from './BaseEntityEx';

// User represents a human / system operator that has access to the system, and can perform operations
// User authentication is done by an external identity provider
export class User extends BaseEntityEx {

	// User name 
	public name: string;

	// The user identity in the external system (e.g. Billing, CRM etc) 
	public externalId: string;

	// User email 
	public email: string;

	// User mobile phone number (for notification and validation) 
	public mobile: string;

	// User type: UNDEFINED | SYSADMIN | SUPPORT | USER 
	public type: UserTypeCode;

	// User status: UNDEFINED | PENDING | ACTIVE |  BLOCKED | SUSPENDED 
	public status: UserStatusCode;

	// Default account ID 
	public defaultAccount: string;

	// When the user signed in for the last time [Epoch milliseconds Timestamp] 
	public lastSignIn: number;

	// List of custom attributes (key-value pairs) for user defined data 
	public labels: Tuple<string, string>[];

	// List of groups that the user belongs to 
	public groups: string[];

	// Set to true for user need to be monitored in the audit log 
	public isTracked: boolean;

}

// New empty instance
export function NewUser() : User {
	let result : User = new User();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.name = '';
	result.externalId = '';
	result.email = '';
	result.mobile = '';
	result.type = 0;
	result.status = 0;
	result.defaultAccount = '';
	result.lastSignIn = 0;
	result.labels = [];
	result.groups = [];
	result.isTracked = false;
	return result;
}


