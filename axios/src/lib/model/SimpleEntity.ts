

// SimpleEntity is a generic wrapper to express a primitive type as an Entity.
// It is useful when you need to treat a simple value (like a string or int) as a full-fledged Entity
// in the system, for example when passing it to functions that expect an Entity interface.
export class SimpleEntity<T> {

	// Value is the wrapped entity value 
	public value: T;

    constructor(value?: T) { 
        if (value !== undefined) { this.value = value; }
    }

}

// New empty instance



