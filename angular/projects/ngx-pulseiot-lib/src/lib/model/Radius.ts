
import { BaseEntity } from './BaseEntity';
import { Tuple } from './Tuple';

// Radius entity is an IP allocation to device IMSI entry
export class Radius extends BaseEntity {

	// Indication to the source location of the record 
	public source: string;

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// When the IP was assigned to the subscriber [Epoch milliseconds Timestamp] 
	public assignedOn: number;

	// Device MAC address 
	public mac: string;

	// Device IP address (IPv4 or IPv6) 
	public ip: string;

	// Device mobile subscriber id (IMSI or SUPI) 
	public sid: string;

	// Device mobile equipment id (IMEI or PEI) 
	public eid: string;

	// Country name 
	public country: string;

	// Mobile network operator name 
	public operator: string;

	// List of attributes 
	public attributes: Tuple<string, string>[];

}

// New empty instance
export function NewRadius() : Radius {
	let result : Radius = new Radius();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.source = '';
	result.accountId = '';
	result.streamId = '';
	result.assignedOn = 0;
	result.mac = '';
	result.ip = '';
	result.sid = '';
	result.eid = '';
	result.country = '';
	result.operator = '';
	result.attributes = [];
	return result;
}


