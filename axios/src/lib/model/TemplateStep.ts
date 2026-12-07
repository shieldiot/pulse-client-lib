
import { HttpMethodCode } from './HttpMethodCode';
import { Tuple } from './Tuple';
import { ResponseExtraction } from './ResponseExtraction';

// TemplateStep defines one HTTP call within an integration workflow.
export class TemplateStep {

	// Display name (e.g., "Login", "Logout") 
	public name: string;

	// Execution order (0-based, ascending) 
	public order: number;

	// True = body comes from Integration.Body 
	public isMain: boolean;

	// True = runs even when previous steps fail 
	public isCleanup: boolean;

	// HTTP method code 
	public method: HttpMethodCode;

	// URL template, supports {{.Params.*}} and {{.Extracted.*}} 
	public url: string;

	// Header templates (key fixed, value templated) 
	public headers: Tuple<string, string>[];

	// Body template (ignored when IsMain=true) 
	public body: string;

	// Values to pull from response body 
	public extractions: ResponseExtraction[];

    constructor(name?: string, order?: number, isMain?: boolean, isCleanup?: boolean, method?: HttpMethodCode, url?: string, headers?: Tuple<string, string>[], body?: string, extractions?: ResponseExtraction[]) { 
        if (name !== undefined) { this.name = name; }
        if (order !== undefined) { this.order = order; }
        if (isMain !== undefined) { this.isMain = isMain; }
        if (isCleanup !== undefined) { this.isCleanup = isCleanup; }
        if (method !== undefined) { this.method = method; }
        if (url !== undefined) { this.url = url; }
        if (headers !== undefined) { this.headers = headers; }
        if (body !== undefined) { this.body = body; }
        if (extractions !== undefined) { this.extractions = extractions; }
    }

}

// New empty instance
export function NewTemplateStep() : TemplateStep {
	let result : TemplateStep = new TemplateStep();
	result.name = '';
	result.order = 0;
	result.isMain = false;
	result.isCleanup = false;
	result.method = 0;
	result.url = '';
	result.headers = [];
	result.body = '';
	result.extractions = [];
	return result;
}


