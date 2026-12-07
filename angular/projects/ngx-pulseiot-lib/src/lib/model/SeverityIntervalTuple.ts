
import { SeverityTypeCode } from './SeverityTypeCode';
import { Interval } from './Interval';

import { NewInterval } from '.';

// SeverityIntervalTuple is tuple of SeverityTypeCode and Interval
export class SeverityIntervalTuple {

	// ALPHA_WEIGHT_FACTOR for shieldex calculation 
	public severity: SeverityTypeCode;

	// ALPHA_WEIGHT_FACTOR for shieldex calculation 
	public interval: Interval;

    constructor(severity?: SeverityTypeCode, interval?: Interval) { 
        if (severity !== undefined) { this.severity = severity; }
        if (interval !== undefined) { this.interval = interval; }
    }

}

// New empty instance
export function NewSeverityIntervalTuple() : SeverityIntervalTuple {
	let result : SeverityIntervalTuple = new SeverityIntervalTuple();
	result.severity = 0;
	result.interval = NewInterval();
	return result;
}


