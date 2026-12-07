

// ResponseExtraction defines how to extract a value from a step's HTTP response.
// Path uses gjson syntax (e.g., "sid", "data.token"). Omit the leading "$.".
export class ResponseExtraction {

	// Variable name, referenced as {{.Extracted.name}} 
	public name: string;

	// gjson path (e.g., "sid", "data.session_id") 
	public path: string;

	// If true, missing value fails the whole workflow 
	public required: boolean;

    constructor(name?: string, path?: string, required?: boolean) { 
        if (name !== undefined) { this.name = name; }
        if (path !== undefined) { this.path = path; }
        if (required !== undefined) { this.required = required; }
    }

}

// New empty instance
export function NewResponseExtraction() : ResponseExtraction {
	let result : ResponseExtraction = new ResponseExtraction();
	result.name = '';
	result.path = '';
	result.required = false;
	return result;
}


