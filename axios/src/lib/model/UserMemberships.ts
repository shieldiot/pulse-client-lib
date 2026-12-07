
import { AccountRole } from './AccountRole';
import { User } from './User';

// UserMemberships model include user data and all its accounts memberships
export class UserMemberships extends User {

	// List of user roles in accounts 
	public accountRoles: AccountRole[];

}

// New empty instance
export function NewUserMemberships() : UserMemberships {
	let result : UserMemberships = new UserMemberships();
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
	result.accountRoles = [];
	return result;
}


