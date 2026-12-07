

// FloatInterval represents an interval of min and max numbers Floats
export class FloatInterval {

	// From interval 
	public from: number;

	// To interval 
	public to: number;

    constructor(from?: number, to?: number) { 
        if (from !== undefined) { this.from = from; }
        if (to !== undefined) { this.to = to; }
    }

}

// New empty instance
export function NewFloatInterval() : FloatInterval {
	let result : FloatInterval = new FloatInterval();
	result.from = 0;
	result.to = 0;
	return result;
}


