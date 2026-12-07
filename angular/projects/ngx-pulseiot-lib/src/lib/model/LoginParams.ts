

// LoginParams model used for authorize user by email
export class LoginParams {

	// User email 
	public email: string;

    constructor(email?: string) { 
        if (email !== undefined) { this.email = email; }
    }

}

// New empty instance
export function NewLoginParams() : LoginParams {
	let result : LoginParams = new LoginParams();
	result.email = '';
	return result;
}


