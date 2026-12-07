

// BaseRestResponse is a common structure for all response types
export class BaseRestResponse {

	// Error code (0 for success) 
	public code: number;

	// Error message 
	public error: string;

    constructor(code?: number, error?: string) { 
        if (code !== undefined) { this.code = code; }
        if (error !== undefined) { this.error = error; }
    }

}

// New empty instance
export function NewBaseRestResponse() : BaseRestResponse {
	let result : BaseRestResponse = new BaseRestResponse();
	result.code = 0;
	result.error = '';
	return result;
}


