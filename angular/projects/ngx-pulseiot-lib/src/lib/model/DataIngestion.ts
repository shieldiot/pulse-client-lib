
import { DeviceTypeCode } from './DeviceTypeCode';
import { DeviceCreationCode } from './DeviceCreationCode';
import { DeviceIdentityCode } from './DeviceIdentityCode';

// DataIngestion is the ingestion pipeline configuration
export class DataIngestion {

	// Input files location 
	public inputURI: string;

	// File format: pcap / pcapng (default) 
	public format: string;

	// Where to archive processed files 
	public archiveURI: string;

	// Input files extensions (filter by extensions) - ignore if empty 
	public inputFilesExt: string[];

	// List of IoT devices subnets 
	public subNets: string[];

	// List of subnets or IPs to exclude 
	public exclude: string[];

	// List of allowed IPs/Subnets (ACL) 
	public allowedAcl: string[];

	// Usage time window for aggregation (in seconds) 
	public usageTimeWindowSec: number;

	// Session time window for aggregation (in seconds) 
	public sessionTimeWindowSec: number;

	// Cron schedule template in 6 segment format (see: https://en.wikipedia.org/wiki/Cron) - leave empty for immediate processing 
	public schedule: string;

	// Default device type code 
	public defaultDeviceType: DeviceTypeCode;

	// How to create devices during the PCAP parsing (NONE | IP | SID | EID) 
	public deviceCreationPolicy: DeviceCreationCode;

	// How to identify devices during the PCAP parsing (NONE | IP | SID | EID) 
	public deviceIdentityPolicy: DeviceIdentityCode;

	// Flag to indicate if RADIUS protocol support ( to infer device identity ) is enabled 
	public radiusSupport: boolean;

    constructor(inputURI?: string, format?: string, archiveURI?: string, inputFilesExt?: string[], subNets?: string[], exclude?: string[], allowedAcl?: string[], usageTimeWindowSec?: number, sessionTimeWindowSec?: number, schedule?: string, defaultDeviceType?: DeviceTypeCode, deviceCreationPolicy?: DeviceCreationCode, deviceIdentityPolicy?: DeviceIdentityCode, radiusSupport?: boolean) { 
        if (inputURI !== undefined) { this.inputURI = inputURI; }
        if (format !== undefined) { this.format = format; }
        if (archiveURI !== undefined) { this.archiveURI = archiveURI; }
        if (inputFilesExt !== undefined) { this.inputFilesExt = inputFilesExt; }
        if (subNets !== undefined) { this.subNets = subNets; }
        if (exclude !== undefined) { this.exclude = exclude; }
        if (allowedAcl !== undefined) { this.allowedAcl = allowedAcl; }
        if (usageTimeWindowSec !== undefined) { this.usageTimeWindowSec = usageTimeWindowSec; }
        if (sessionTimeWindowSec !== undefined) { this.sessionTimeWindowSec = sessionTimeWindowSec; }
        if (schedule !== undefined) { this.schedule = schedule; }
        if (defaultDeviceType !== undefined) { this.defaultDeviceType = defaultDeviceType; }
        if (deviceCreationPolicy !== undefined) { this.deviceCreationPolicy = deviceCreationPolicy; }
        if (deviceIdentityPolicy !== undefined) { this.deviceIdentityPolicy = deviceIdentityPolicy; }
        if (radiusSupport !== undefined) { this.radiusSupport = radiusSupport; }
    }

}

// New empty instance
export function NewDataIngestion() : DataIngestion {
	let result : DataIngestion = new DataIngestion();
	result.inputURI = '';
	result.format = '';
	result.archiveURI = '';
	result.inputFilesExt = [];
	result.subNets = [];
	result.exclude = [];
	result.allowedAcl = [];
	result.usageTimeWindowSec = 0;
	result.sessionTimeWindowSec = 0;
	result.schedule = '';
	result.defaultDeviceType = 0;
	result.deviceCreationPolicy = 0;
	result.deviceIdentityPolicy = 0;
	result.radiusSupport = false;
	return result;
}


