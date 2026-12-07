

// StringIntValue model used as a string key-value pair
export class StringIntValue {

	// Tuple key 
	public key: string;

	// Tuple value 
	public value: number;

    constructor(key?: string, value?: number) { 
        if (key !== undefined) { this.key = key; }
        if (value !== undefined) { this.value = value; }
    }

}

// New empty instance
export function NewStringIntValue() : StringIntValue {
	let result : StringIntValue = new StringIntValue();
	result.key = '';
	result.value = 0;
	return result;
}


