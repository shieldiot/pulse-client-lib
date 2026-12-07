
import { Tuple } from './Tuple';
import { SeriesData } from './SeriesData';

// GraphSeries model represents a set of data points over min,max group of points. T used as a type for key in SeriesData, V used as a value in SeriesData
export class GraphSeries<T,V> {

	// Name of the time series 
	public name: string;

	// Map of int element to its internal object: range, internalValues 
	public values: Tuple<number, SeriesData<T,V>>[];

    constructor(name?: string, values?: Tuple<number, SeriesData<T,V>>[]) { 
        if (name !== undefined) { this.name = name; }
        if (values !== undefined) { this.values = values; }
    }

}

// New empty instance



