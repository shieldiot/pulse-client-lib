
import { ShieldexConfig } from './ShieldexConfig';
import { EventSeverityConfig } from './EventSeverityConfig';
import { DeviceConfig } from './DeviceConfig';
import { BaseEntity } from './BaseEntity';
import { Thresholds } from './Thresholds';

import { NewThresholds, NewShieldexConfig, NewEventSeverityConfig, NewDeviceConfig } from '.';

// StreamAnalyticsConfig (temporary name - should be changed to StreamConfig) keeps the AI and rules related parameters and thresholds
// It was separated from Stream since we should not provide him access to this data structure
export class StreamAnalyticsConfig extends BaseEntity {

	// Account id 
	public accountId: string;

	// Set of stream configuration thresholds 
	public thresholds: Thresholds;

	// Set of stream shieldex configuration 
	public shieldexConfig: ShieldexConfig;

	// Set of event severity configuration 
	public eventSeverityConfig: EventSeverityConfig;

	// Set of device related configurations 
	public deviceConfig: DeviceConfig;

}

// New empty instance
export function NewStreamAnalyticsConfig() : StreamAnalyticsConfig {
	let result : StreamAnalyticsConfig = new StreamAnalyticsConfig();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.thresholds = NewThresholds();
	result.shieldexConfig = NewShieldexConfig();
	result.eventSeverityConfig = NewEventSeverityConfig();
	result.deviceConfig = NewDeviceConfig();
	return result;
}


