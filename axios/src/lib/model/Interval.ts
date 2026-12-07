

// Interval represents an interval of min and max numbers
export class Interval {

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
export function NewInterval() : Interval {
	let result : Interval = new Interval();
	result.from = 0;
	result.to = 0;
	return result;
}


