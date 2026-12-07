
import { Tuple } from './Tuple';
import { Interval } from './Interval';

import { NewInterval } from '.';

// SeriesData model represents a set of data structure for graphs
export class SeriesData<T,V> {

	// Range of the series (from ... to) 
	public interval: Interval;

	// Map of int element to its value 
	public values: Tuple<T, V>[];

    constructor(interval?: Interval, values?: Tuple<T, V>[]) { 
        if (interval !== undefined) { this.interval = interval; }
        if (values !== undefined) { this.values = values; }
    }

}

// New empty instance



