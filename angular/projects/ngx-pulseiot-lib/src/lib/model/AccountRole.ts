
import { MemberRoleCode } from './MemberRoleCode';
import { AccountStatusCode } from './AccountStatusCode';

// AccountRole model represents specific role in an account
export class AccountRole {

	// Account id 
	public accountId: string;

	// Account Name (for display only) 
	public accountName: string;

	// User role in the account: UNDEFINED | ADMIN | OPERATOR | VIEWER 
	public role: MemberRoleCode;

	// Account status (for display and account selection only, filled in user memberships) 
	public accountStatus: AccountStatusCode;

    constructor(accountId?: string, accountName?: string, role?: MemberRoleCode, accountStatus?: AccountStatusCode) { 
        if (accountId !== undefined) { this.accountId = accountId; }
        if (accountName !== undefined) { this.accountName = accountName; }
        if (role !== undefined) { this.role = role; }
        if (accountStatus !== undefined) { this.accountStatus = accountStatus; }
    }

}

// New empty instance
export function NewAccountRole() : AccountRole {
	let result : AccountRole = new AccountRole();
	result.accountId = '';
	result.accountName = '';
	result.role = 0;
	result.accountStatus = 0;
	return result;
}


