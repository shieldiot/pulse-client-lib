
import { AccountRole } from './AccountRole';
import { BaseEntity } from './BaseEntity';

// Group represents a set of memberships to various accounts.
export class Group extends BaseEntity {

	// Group name 
	public name: string;

	// The group identity in the external system (e.g. Billing, CRM etc) 
	public externalId: string;

	// Group email 
	public email: string;

	// List of group roles in accounts 
	public accountRoles: AccountRole[];

}

// New empty instance
export function NewGroup() : Group {
	let result : Group = new Group();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.name = '';
	result.externalId = '';
	result.email = '';
	result.accountRoles = [];
	return result;
}


