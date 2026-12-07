
import { TimeFrame } from './TimeFrame';
import { TimeDataPoint } from './TimeDataPoint';

import { NewTimeFrame } from '.';

// TimeSeries represents a named collection of data points over a specific time range.
export class TimeSeries<T> {

	// Name of the time series 
	public name: string;

	// Range covers the start and end time of the series 
	public range: TimeFrame;

	// Values contains the data points 
	public values: TimeDataPoint<T>[];

    constructor(name?: string, range?: TimeFrame, values?: TimeDataPoint<T>[]) { 
        if (name !== undefined) { this.name = name; }
        if (range !== undefined) { this.range = range; }
        if (values !== undefined) { this.values = values; }
    }

}

// New empty instance



