
import { BaseEntity } from './BaseEntity';

// StixIndicator represents a single STIX 2.1 indicator (malicious IP) stored
// in a StixCollection. Polled by customer firewalls via TAXII 2.1 Get Objects.
// The entity Id follows STIX format: "indicator--<uuid v4>".
export class StixIndicator extends BaseEntity {

	// Owner account 
	public accountId: string;

	// FK to StixCollection 
	public collectionId: string;

	// Source IP being blocked (v4 or v6 string) 
	public ipValue: string;

	// 4 or 6 
	public ipVersion: number;

	// Rendered STIX pattern: [ipv4-addr:value = '203.0.113.5'] 
	public pattern: string;

	// Event that triggered the block (may be empty for auto-block) 
	public sourceEventId: string;

	// Device involved in the event (if applicable) 
	public sourceDeviceId: string;

	// server-assigned; drives TAXII `added_after`. Bumped on modification. 
	public dateAdded: number;

	// STIX `modified` timestamp; bumped on revoke 
	public modified: number;

	// STIX `valid_from` 
	public validFrom: number;

	// STIX `valid_until` (default: ValidFrom + 30 days) 
	public validUntil: number;

	// false initially; true after unblock 
	public revoked: boolean;

	// 0 = not revoked 
	public revokedAt: number;

	// STIX object version used by TAXII manifest 
	public version: number;

	// Rendered STIX `name` (from template parameter) 
	public name: string;

	// Rendered STIX `description` (from template parameter) 
	public description: string;

	// CSV of STIX `indicator_types` open-vocab values 
	public indicatorTypes: string;

}

// New empty instance
export function NewStixIndicator() : StixIndicator {
	let result : StixIndicator = new StixIndicator();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.collectionId = '';
	result.ipValue = '';
	result.ipVersion = 0;
	result.pattern = '';
	result.sourceEventId = '';
	result.sourceDeviceId = '';
	result.dateAdded = 0;
	result.modified = 0;
	result.validFrom = 0;
	result.validUntil = 0;
	result.revoked = false;
	result.revokedAt = 0;
	result.version = 0;
	result.name = '';
	result.description = '';
	result.indicatorTypes = '';
	return result;
}


