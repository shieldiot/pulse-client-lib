

// IntKeyValue model used as a tuple of int to int key-value pair
export class IntKeyValue {

	// Tuple key 
	public key: number;

	// Tuple value 
	public value: number;

    constructor(key?: number, value?: number) { 
        if (key !== undefined) { this.key = key; }
        if (value !== undefined) { this.value = value; }
    }

}

// New empty instance
export function NewIntKeyValue() : IntKeyValue {
	let result : IntKeyValue = new IntKeyValue();
	result.key = 0;
	result.value = 0;
	return result;
}


