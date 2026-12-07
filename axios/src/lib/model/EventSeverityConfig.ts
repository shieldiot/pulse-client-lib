
import { SeverityIntervalTuple } from './SeverityIntervalTuple';

// EventSeverityConfig is a list of event severity configuration
export class EventSeverityConfig {

	// List of severity configurations key-value. Value of type Interval 
	public severityConfigs: SeverityIntervalTuple[];

    constructor(severityConfigs?: SeverityIntervalTuple[]) { 
        if (severityConfigs !== undefined) { this.severityConfigs = severityConfigs; }
    }

}

// New empty instance
export function NewEventSeverityConfig() : EventSeverityConfig {
	let result : EventSeverityConfig = new EventSeverityConfig();
	result.severityConfigs = [];
	return result;
}


