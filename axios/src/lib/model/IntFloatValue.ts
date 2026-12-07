

// IntFloatValue model used as a tuple of int to float64 key-value pair
export class IntFloatValue {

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
export function NewIntFloatValue() : IntFloatValue {
	let result : IntFloatValue = new IntFloatValue();
	result.key = 0;
	result.value = 0;
	return result;
}


