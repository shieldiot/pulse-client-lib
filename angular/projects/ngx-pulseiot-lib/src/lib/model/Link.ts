
import { SeverityTypeCode } from './SeverityTypeCode';

// Link represents a relation between two nodes
export class Link {

	// Unique object Id 
	public id: string;

	// Source node Id 
	public src: string;

	// Destination node Id 
	public dst: string;

	// Textual description of this link 
	public name: string;

	// Numeric value of this link 
	public value: number;

	// Event severity: UNDEFINED | LOW | MEDIUM |  HIGH | ... 
	public severity: SeverityTypeCode;

	// Number of events related to the link for the time period (calculated field) 
	public eventCount: number;

    constructor(id?: string, src?: string, dst?: string, name?: string, value?: number, severity?: SeverityTypeCode, eventCount?: number) { 
        if (id !== undefined) { this.id = id; }
        if (src !== undefined) { this.src = src; }
        if (dst !== undefined) { this.dst = dst; }
        if (name !== undefined) { this.name = name; }
        if (value !== undefined) { this.value = value; }
        if (severity !== undefined) { this.severity = severity; }
        if (eventCount !== undefined) { this.eventCount = eventCount; }
    }

}

// New empty instance
export function NewLink() : Link {
	let result : Link = new Link();
	result.id = '';
	result.src = '';
	result.dst = '';
	result.name = '';
	result.value = 0;
	result.severity = 0;
	result.eventCount = 0;
	return result;
}


