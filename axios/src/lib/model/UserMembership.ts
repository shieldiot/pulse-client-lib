
import { User } from './User';
import { AccountRole } from './AccountRole';

import { NewAccountRole } from '.';

// UserMembership model include user data with a specific account membership
export class UserMembership extends User {

	// User role in the account 
	public accountRole: AccountRole;

}

// New empty instance
export function NewUserMembership() : UserMembership {
	let result : UserMembership = new UserMembership();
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
	result.accountRole = NewAccountRole();
	return result;
}


