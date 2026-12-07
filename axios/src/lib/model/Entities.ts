

// Entities is a generic wrapper to express a list of primitive or complex types as an Entity.
// It allows a collection of items to be treated as a single Entity unit.
export class Entities<T> {

	// Values is the list of wrapped entities or values 
	public values: T[];

    constructor(values?: T[]) { 
        if (values !== undefined) { this.values = values; }
    }

}

// New empty instance



