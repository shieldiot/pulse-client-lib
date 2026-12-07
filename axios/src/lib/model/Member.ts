
import { MemberRoleCode } from './MemberRoleCode';
import { BaseEntity } from './BaseEntity';

// Member represents a user in the account and the role he has in this account
// User may have several memberships for several accounts, each with a different role
export class Member extends BaseEntity {

	// User id 
	public userId: string;

	// Account id 
	public accountId: string;

	// User role in the account: UNDEFINED | ADMIN | OPERATOR | VIEWER 
	public role: MemberRoleCode;

}

// New empty instance
export function NewMember() : Member {
	let result : Member = new Member();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.userId = '';
	result.accountId = '';
	result.role = 0;
	return result;
}


