
import { EventTypeCode } from './EventTypeCode';

// RuleCountThresholdConfig is a set of event type to threshold
export class RuleCountThresholdConfig {

	// event type code 
	public eventType: EventTypeCode;

	// occurrences threshold 
	public threshold: number;

    constructor(eventType?: EventTypeCode, threshold?: number) { 
        if (eventType !== undefined) { this.eventType = eventType; }
        if (threshold !== undefined) { this.threshold = threshold; }
    }

}

// New empty instance
export function NewRuleCountThresholdConfig() : RuleCountThresholdConfig {
	let result : RuleCountThresholdConfig = new RuleCountThresholdConfig();
	result.eventType = 0;
	result.threshold = 0;
	return result;
}


