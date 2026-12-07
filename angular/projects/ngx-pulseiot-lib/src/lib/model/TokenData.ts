

// TokenData model represents user info encrypted with the JWT token
export class TokenData {

	// Account ID 
	public accountId: string;

	// Authenticated subject ID (can be user, or service account) 
	public subjectId: string;

	// Subject type enum 
	public subjectType: number;

	// Role of user in the account (Role should be specified as Flags (Bitmask) 
	public subjectRole: number;

	// User status enum 
	public status: number;

	// Token expiration [Epoch milliseconds Timestamp] 
	public expiresIn: number;

    constructor(accountId?: string, subjectId?: string, subjectType?: number, subjectRole?: number, status?: number, expiresIn?: number) { 
        if (accountId !== undefined) { this.accountId = accountId; }
        if (subjectId !== undefined) { this.subjectId = subjectId; }
        if (subjectType !== undefined) { this.subjectType = subjectType; }
        if (subjectRole !== undefined) { this.subjectRole = subjectRole; }
        if (status !== undefined) { this.status = status; }
        if (expiresIn !== undefined) { this.expiresIn = expiresIn; }
    }

}

// New empty instance
export function NewTokenData() : TokenData {
	let result : TokenData = new TokenData();
	result.accountId = '';
	result.subjectId = '';
	result.subjectType = 0;
	result.subjectRole = 0;
	result.status = 0;
	result.expiresIn = 0;
	return result;
}


