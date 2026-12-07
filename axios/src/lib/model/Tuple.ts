

// Tuple represents a generic key-value pair.
// It is useful for storing associated data where a full map is not needed or order matters.
// Type Parameters:
// - K: The type of the key.
// - V: The type of the value.
export class Tuple<K,V> {

	// Key is the first element of the tuple 
	public key: K;

	// Value is the second element of the tuple 
	public value: V;

    constructor(key?: K, value?: V) { 
        if (key !== undefined) { this.key = key; }
        if (value !== undefined) { this.value = value; }
    }

}

// New empty instance



