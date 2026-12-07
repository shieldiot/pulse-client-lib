
import { Tuple } from './Tuple';
import { DeviceActionCode } from './DeviceActionCode';
import { SIM } from './SIM';
import { GeoData } from './GeoData';
import { BaseEntity } from './BaseEntity';
import { DeviceTypeCode } from './DeviceTypeCode';
import { DeviceStatusCode } from './DeviceStatusCode';

import { NewGeoData } from '.';

// Device entity is an IoT device representation with attributes and state
// Device may have several external identities such as
// * IMSI - International mobile subscriber identity (2G/3G/4G)
// * SUPI - Subscription Permanent Identifier (IMSI equivalent for 5G)
// * IMEI - International Mobile Equipment Identity (2G/3G/4G)
// * SUCI - Subscription Concealed Identifier (5G)
export class Device extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// The device identity in the external system (used for integration) 
	public externalId: string;

	// Device name 
	public name: string;

	// Device description 
	public description: string;

	// Country name 
	public country: string;

	// Mobile network operator name 
	public operator: string;

	// Device type: UNDEFINED | CONTROLLER | METER | SENSOR ... 
	public type: DeviceTypeCode;

	// Device status: UNDEFINED | PENDING | ACTIVE |  INACTIVE | SUSPENDED 
	public status: DeviceStatusCode;

	// Device last activity timestamp [Epoch milliseconds Timestamp] 
	public lastActivity: number;

	// Device MAC address 
	public mac: string;

	// Device IP address (IPv4 or IPv6) 
	public ip: string;

	// Device mobile subscriber id (IMSI or SUPI) 
	public sid: string;

	// Device mobile equipment id (IMEI or PEI) 
	public eid: string;

	// Device current security score 
	public score: number;

	// List of device tags 
	public tags: string[];

	// List of attributes (key-value pairs) 
	public labels: Tuple<string, string>[];

	// Number of events for the time period (calculated field) 
	public eventCount: number;

	// Action applied on the device 
	public actionApplied: DeviceActionCode;

	// Who applied the action (user id) 
	public ActionAppliedBy: string;

	// When action was applied [Epoch milliseconds Timestamp] 
	public ActionAppliedOn: number;

	// List of SIM cards associated with the device 
	public simCards: SIM[];

	// GeoIP information based on MaxMind database for device address 
	public address: GeoData;

}

// New empty instance
export function NewDevice() : Device {
	let result : Device = new Device();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.externalId = '';
	result.name = '';
	result.description = '';
	result.country = '';
	result.operator = '';
	result.type = 0;
	result.status = 0;
	result.lastActivity = 0;
	result.mac = '';
	result.ip = '';
	result.sid = '';
	result.eid = '';
	result.score = 0;
	result.tags = [];
	result.labels = [];
	result.eventCount = 0;
	result.actionApplied = 0;
	result.ActionAppliedBy = '';
	result.ActionAppliedOn = 0;
	result.simCards = [];
	result.address = NewGeoData();
	return result;
}


