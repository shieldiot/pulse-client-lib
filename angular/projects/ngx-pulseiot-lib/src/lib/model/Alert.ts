
import { BaseEntityEx } from './BaseEntityEx';
import { EventTypeCode } from './EventTypeCode';
import { SeverityTypeCode } from './SeverityTypeCode';
import { EventStatusCode } from './EventStatusCode';
import { EventCategoryCode } from './EventCategoryCode';
import { TrafficDirectionCode } from './TrafficDirectionCode';
import { RuleTypeCode } from './RuleTypeCode';
import { GeoData } from './GeoData';
import { Tuple } from './Tuple';

import { NewGeoData } from '.';

// Alert entity
// The Alert entity representing an aggregation of many Event occurrences of the same type to present to the same user
// The purpose of this aggregation is to avoid flooding the user with many (hundreds and thousands) of events of the same type
export class Alert extends BaseEntityEx {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// Device id 
	public deviceId: string;

	// The time of the first event in epoch time milliseconds 
	public startTime: number;

	// The time of the last event in epoch time milliseconds 
	public endTime: number;

	// Event type: UNDEFINED | DDOS | PORT_SCANNING | DEVICE_TAKEOVER ... 
	public type: EventTypeCode;

	// Event severity: UNDEFINED | LOW | MEDIUM |  HIGH | ... 
	public severity: SeverityTypeCode;

	// Event current security score 
	public score: number;

	// Probability score by IP reputation engine 
	public probability: number;

	// Event workflow status: UNDEFINED | NEW | OPEN ... 
	public status: EventStatusCode;

	// Rule engine type 
	public ruleType: RuleTypeCode;

	// Static Rule id 
	public ruleId: string;

	// The allocated IP for the device at the time of the event occurrence 
	public sourceIp: string;

	// Target IP address for some of the events (e.g. suspicious IP) 
	public targetIp: string;

	// GeoIP information based on MaxMind database 
	public targetLocation: GeoData;

	// Event description 
	public description: string;

	// Additional Event tags 
	public tags: string[];

	// List of custom attributes (key-value pairs) 
	public labels: Tuple<string, string>[];

	// Event category 
	public category: EventCategoryCode;

	// Recommended action description to apply 
	public recommendedAction: string;

	// Denotes network traffic direction: UNDEFINED | INBOUND | OUTBOUND 
	public trafficDirection: TrafficDirectionCode;

	// Contains confidence score of malicious IP detection. Value range: 0-100 
	public confidenceScore: number;

	// Event occurrences count 
	public occurrencesCount: number;

}

// New empty instance
export function NewAlert() : Alert {
	let result : Alert = new Alert();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.accountId = '';
	result.streamId = '';
	result.deviceId = '';
	result.startTime = 0;
	result.endTime = 0;
	result.type = 0;
	result.severity = 0;
	result.score = 0;
	result.probability = 0;
	result.status = 0;
	result.ruleType = 0;
	result.ruleId = '';
	result.sourceIp = '';
	result.targetIp = '';
	result.targetLocation = NewGeoData();
	result.description = '';
	result.tags = [];
	result.labels = [];
	result.category = 0;
	result.recommendedAction = '';
	result.trafficDirection = 0;
	result.confidenceScore = 0;
	result.occurrencesCount = 0;
	return result;
}


