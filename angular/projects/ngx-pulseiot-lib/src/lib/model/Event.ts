
import { EventStatusCode } from './EventStatusCode';
import { GeoData } from './GeoData';
import { EventCategoryCode } from './EventCategoryCode';
import { SeverityTypeCode } from './SeverityTypeCode';
import { RuleTypeCode } from './RuleTypeCode';
import { Tuple } from './Tuple';
import { EventOccurrence } from './EventOccurrence';
import { TrafficDirectionCode } from './TrafficDirectionCode';
import { Indicator } from './Indicator';
import { BaseEntityEx } from './BaseEntityEx';
import { EventTypeCode } from './EventTypeCode';

import { NewGeoData } from '.';

// Event entity
// The Event entity is created by multiple services (e.g. ip reputation, static rules, anomaly detection) by analyzing network statistics (usage and session data) and related to specific IP address.
// Multiple Events created by the same root cause in a specific timeframe should be represented in a single Alert, this is because in case of a burst, the user
// should not see hundreds or thousands events but only few alerts pointing to the same root cause (since resolving the root cause of a single alert should resolve all the events)
// For that reason, the event Id and Alert Id should be predictable values and identical to the same event in a time frame
// Event ID pattern: [deviceId]:[ruleId]:[1_minute_rounded_timestamp] - to ensure all events on the same device from the same rule within a minute will share the same Id
// Alert ID pattern: [deviceId]:[ruleId]:[1_month_rounded_timestamp] - to ensure all events on the same device from the same rule within a month will share the same Id to create a single alert
export class Event extends BaseEntityEx {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// Device id 
	public deviceId: string;

	// Alert id 
	public alertId: string;

	// If an event has been created from Suricata's alert, holds corresponding Suricata's flow_id 
	public flowId: number;

	// Start window time in epoch time milliseconds 
	public startTime: number;

	// End window time in epoch time milliseconds 
	public endTime: number;

	// Event type: UNDEFINED | DDOS | PORT_SCANNING | DEVICE_TAKEOVER ... 
	public type: EventTypeCode;

	// Event severity: UNDEFINED | LOW | MEDIUM |  HIGH | ... 
	public severity: SeverityTypeCode;

	// Event current security score 
	public score: number;

	// Probability score by IP reputation engine 
	public probability: number;

	// NOT IN USE - (moved to Alert) Will be removed in the NExt version 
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

	// List of occurrences of the aggregated event - NOT IN USE - WILL BE REMOVED IN THE NEXT VERSION 
	public occurrences: EventOccurrence[];

	// Denotes network traffic direction: UNDEFINED | INBOUND | OUTBOUND 
	public trafficDirection: TrafficDirectionCode;

	// Contains confidence score of malicious IP detection. Value range: 0-100 
	public confidenceScore: number;

	// Event occurrences count 
	public occurrencesCount: number;

	// List of event occurrence indicators 
	public indicators: Indicator[];

	// Referenced source file 
	public source: string;

	// 
	public srcPort: number;

	// 
	public dstPort: number;

}

// New empty instance
export function NewEvent() : Event {
	let result : Event = new Event();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.accountId = '';
	result.streamId = '';
	result.deviceId = '';
	result.alertId = '';
	result.flowId = 0;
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
	result.occurrences = [];
	result.trafficDirection = 0;
	result.confidenceScore = 0;
	result.occurrencesCount = 0;
	result.indicators = [];
	result.source = '';
	result.srcPort = 0;
	result.dstPort = 0;
	return result;
}


