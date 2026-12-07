

// TemplateParameter defines a parameter the user must provide when creating an
// integration from this template (e.g., management_ip, username, password).
export class TemplateParameter {

	// Parameter identifier used in {{.Params.name}} templates 
	public name: string;

	// UI display label 
	public label: string;

	// "string" | "password" | "number" 
	public type: string;

	// Whether the parameter must be supplied 
	public required: boolean;

	// Optional default value 
	public defaultVal: string;

    constructor(name?: string, label?: string, type?: string, required?: boolean, defaultVal?: string) { 
        if (name !== undefined) { this.name = name; }
        if (label !== undefined) { this.label = label; }
        if (type !== undefined) { this.type = type; }
        if (required !== undefined) { this.required = required; }
        if (defaultVal !== undefined) { this.defaultVal = defaultVal; }
    }

}

// New empty instance
export function NewTemplateParameter() : TemplateParameter {
	let result : TemplateParameter = new TemplateParameter();
	result.name = '';
	result.label = '';
	result.type = '';
	result.required = false;
	result.defaultVal = '';
	return result;
}


