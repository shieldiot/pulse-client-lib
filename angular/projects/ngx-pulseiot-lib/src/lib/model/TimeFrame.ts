

// TimeFrame represents a time interval with a start and end timestamp.
export class TimeFrame {

	// From is the start timestamp 
	public from: number;

	// To is the end timestamp 
	public to: number;

    constructor(from?: number, to?: number) { 
        if (from !== undefined) { this.from = from; }
        if (to !== undefined) { this.to = to; }
    }

}

// New empty instance
export function NewTimeFrame() : TimeFrame {
	let result : TimeFrame = new TimeFrame();
	result.from = 0;
	result.to = 0;
	return result;
}


