
import { DataIngestion } from './DataIngestion';
import { UsageTransform } from './UsageTransform';
import { EventSeverityConfig } from './EventSeverityConfig';
import { DeviceActionCode } from './DeviceActionCode';
import { DeviceConfig } from './DeviceConfig';
import { IdsConfig } from './IdsConfig';
import { SessionTransform } from './SessionTransform';
import { Thresholds } from './Thresholds';
import { ShieldexConfig } from './ShieldexConfig';

import { NewDataIngestion, NewSessionTransform, NewUsageTransform, NewThresholds, NewShieldexConfig, NewEventSeverityConfig, NewDeviceConfig, NewIdsConfig } from '.';

// StreamConfig is a stream configuration description
export class StreamConfig {

	// Stream data ingestion pipeline 
	public ingest: DataIngestion;

	// Session data transform parameters (normalize values) 
	public sessionTransform: SessionTransform;

	// Usage data transform parameters (normalize values) 
	public usageTransform: UsageTransform;

	// Set of stream configuration thresholds 
	public thresholds: Thresholds;

	// Set of stream shieldex configuration 
	public shieldexConfig: ShieldexConfig;

	// Set of event severity configuration 
	public eventSeverityConfig: EventSeverityConfig;

	// Set of available preventive actions to apply 
	public preventiveActions: DeviceActionCode[];

	// Set of device related configurations 
	public deviceConfig: DeviceConfig;

	// 
	public parserRules: string[];

	// Set of IDS rule configurations 
	public idsConfig: IdsConfig;

    constructor(ingest?: DataIngestion, sessionTransform?: SessionTransform, usageTransform?: UsageTransform, thresholds?: Thresholds, shieldexConfig?: ShieldexConfig, eventSeverityConfig?: EventSeverityConfig, preventiveActions?: DeviceActionCode[], deviceConfig?: DeviceConfig, parserRules?: string[], idsConfig?: IdsConfig) { 
        if (ingest !== undefined) { this.ingest = ingest; }
        if (sessionTransform !== undefined) { this.sessionTransform = sessionTransform; }
        if (usageTransform !== undefined) { this.usageTransform = usageTransform; }
        if (thresholds !== undefined) { this.thresholds = thresholds; }
        if (shieldexConfig !== undefined) { this.shieldexConfig = shieldexConfig; }
        if (eventSeverityConfig !== undefined) { this.eventSeverityConfig = eventSeverityConfig; }
        if (preventiveActions !== undefined) { this.preventiveActions = preventiveActions; }
        if (deviceConfig !== undefined) { this.deviceConfig = deviceConfig; }
        if (parserRules !== undefined) { this.parserRules = parserRules; }
        if (idsConfig !== undefined) { this.idsConfig = idsConfig; }
    }

}

// New empty instance
export function NewStreamConfig() : StreamConfig {
	let result : StreamConfig = new StreamConfig();
	result.ingest = NewDataIngestion();
	result.sessionTransform = NewSessionTransform();
	result.usageTransform = NewUsageTransform();
	result.thresholds = NewThresholds();
	result.shieldexConfig = NewShieldexConfig();
	result.eventSeverityConfig = NewEventSeverityConfig();
	result.preventiveActions = [];
	result.deviceConfig = NewDeviceConfig();
	result.parserRules = [];
	result.idsConfig = NewIdsConfig();
	return result;
}


