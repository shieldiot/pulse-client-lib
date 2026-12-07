
import { Indicator } from './Indicator';
import { TrafficDirectionCode } from './TrafficDirectionCode';

// EventOccurrence is a single instance of event generated for the same deviceId based on the same rule on the same month
export class EventOccurrence {

	// Event occurrence time in epoch time milliseconds 
	public timestamp: number;

	// Referenced source file 
	public source: string;

	// The allocated IP for the device at the time of the event occurrence 
	public sourceIp: string;

	// List of event occurrence indicators 
	public indicators: Indicator[];

	// Denotes network traffic direction: UNDEFINED | INBOUND | OUTBOUND 
	public trafficDirection: TrafficDirectionCode;

    constructor(timestamp?: number, source?: string, sourceIp?: string, indicators?: Indicator[], trafficDirection?: TrafficDirectionCode) { 
        if (timestamp !== undefined) { this.timestamp = timestamp; }
        if (source !== undefined) { this.source = source; }
        if (sourceIp !== undefined) { this.sourceIp = sourceIp; }
        if (indicators !== undefined) { this.indicators = indicators; }
        if (trafficDirection !== undefined) { this.trafficDirection = trafficDirection; }
    }

}

// New empty instance
export function NewEventOccurrence() : EventOccurrence {
	let result : EventOccurrence = new EventOccurrence();
	result.timestamp = 0;
	result.source = '';
	result.sourceIp = '';
	result.indicators = [];
	result.trafficDirection = 0;
	return result;
}


