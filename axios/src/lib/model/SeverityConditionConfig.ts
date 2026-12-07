
import { SeverityTypeCode } from './SeverityTypeCode';
import { Interval } from './Interval';

import { NewInterval } from '.';

// SeverityConditionConfig is a set of severity configuration configs
export class SeverityConditionConfig {

	// Condition severity such as High, Medium, Low... 
	public conditionSeverity: SeverityTypeCode;

	// List of severities type codes 
	public sevs: SeverityTypeCode[];

	// Count of occurrences 
	public countTH: number;

	// Severity factor 
	public severityFactor: number;

	// range of the score per severity 
	public severityRange: Interval;

    constructor(conditionSeverity?: SeverityTypeCode, sevs?: SeverityTypeCode[], countTH?: number, severityFactor?: number, severityRange?: Interval) { 
        if (conditionSeverity !== undefined) { this.conditionSeverity = conditionSeverity; }
        if (sevs !== undefined) { this.sevs = sevs; }
        if (countTH !== undefined) { this.countTH = countTH; }
        if (severityFactor !== undefined) { this.severityFactor = severityFactor; }
        if (severityRange !== undefined) { this.severityRange = severityRange; }
    }

}

// New empty instance
export function NewSeverityConditionConfig() : SeverityConditionConfig {
	let result : SeverityConditionConfig = new SeverityConditionConfig();
	result.conditionSeverity = 0;
	result.sevs = [];
	result.countTH = 0;
	result.severityFactor = 0;
	result.severityRange = NewInterval();
	return result;
}


