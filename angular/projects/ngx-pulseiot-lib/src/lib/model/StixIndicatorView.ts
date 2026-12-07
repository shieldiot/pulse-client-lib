import { BaseEntity } from './BaseEntity';

// StixIndicatorView system STIX/TAXII feed indicator with the triggering account name
export class StixIndicatorView extends BaseEntity {

	// 
	public accountId: string;

	// 
	public accountName: string;

	// 
	public ipValue: string;

	// 
	public ipVersion: number;

	// 
	public sourceEventId: string;

	// 
	public sourceDeviceId: string;

	// 
	public validFrom: number;

	// 
	public validUntil: number;

	// 
	public revoked: boolean;

	// 
	public revokedAt: number;

	// 
	public name: string;

	// 
	public description: string;

}

// New empty instance
export function NewStixIndicatorView() : StixIndicatorView {
	let result : StixIndicatorView = new StixIndicatorView();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.accountName = '';
	result.ipValue = '';
	result.ipVersion = 0;
	result.sourceEventId = '';
	result.sourceDeviceId = '';
	result.validFrom = 0;
	result.validUntil = 0;
	result.revoked = false;
	result.revokedAt = 0;
	result.name = '';
	result.description = '';
	return result;
}


