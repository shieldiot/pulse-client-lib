

// StringKeyValue model used as a string key-value pair
export class StringKeyValue {

	// Tuple key 
	public key: string;

	// Tuple value 
	public value: string;

    constructor(key?: string, value?: string) { 
        if (key !== undefined) { this.key = key; }
        if (value !== undefined) { this.value = value; }
    }

}

// New empty instance
export function NewStringKeyValue() : StringKeyValue {
	let result : StringKeyValue = new StringKeyValue();
	result.key = '';
	result.value = '';
	return result;
}


