

// errorStruct is the default implementation of the Error interface.
export class errorStruct {

	// code is the numeric error code 
	public code: number;

	// text is the error message 
	public text: string;

    constructor(code?: number, text?: string) { 
        if (code !== undefined) { this.code = code; }
        if (text !== undefined) { this.text = text; }
    }

}

// New empty instance
export function NewerrorStruct() : errorStruct {
	let result : errorStruct = new errorStruct();
	result.code = 0;
	result.text = '';
	return result;
}


