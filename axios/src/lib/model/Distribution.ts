
import { Tuple } from './Tuple';

// Distribution model represents a grouped counts of elements of generic type int (usually enum)
export class Distribution<V> {

	// Distribution name 
	public name: string;

	// Total count (of all elements) 
	public total: number;

	// Map of int element to its count 
	public values: Tuple<V, number>[];

    constructor(name?: string, total?: number, values?: Tuple<V, number>[]) { 
        if (name !== undefined) { this.name = name; }
        if (total !== undefined) { this.total = total; }
        if (values !== undefined) { this.values = values; }
    }

}

// New empty instance



