

// TimeDataPoint represents a generic data point associated with a timestamp.
export class TimeDataPoint<V> {

	// Timestamp of the data point 
	public timestamp: number;

	// Value of the data point 
	public value: V;

    constructor(timestamp?: number, value?: V) { 
        if (timestamp !== undefined) { this.timestamp = timestamp; }
        if (value !== undefined) { this.value = value; }
    }

}

// New empty instance



