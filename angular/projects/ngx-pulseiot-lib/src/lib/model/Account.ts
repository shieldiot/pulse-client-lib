
import { AccountTypeCode } from './AccountTypeCode';
import { AccountStatusCode } from './AccountStatusCode';
import { Tuple } from './Tuple';
import { AccountSettings } from './AccountSettings';
import { BaseEntity } from './BaseEntity';

import { NewAccountSettings } from '.';

// Account is a tenant in the system (customer)
export class Account extends BaseEntity {

	// Account name 
	public name: string;

	// The account identity in the external system (e.g. Billing, CRM etc) 
	public externalId: string;

	// The tenant APN name in the connectivity provider's mobile code 
	public providerAPN: string;

	// Account description 
	public description: string;

	// Account Type: UNDEFINED | DEMO | TRIAL | PARTNER | CUSTOMER 
	public type: AccountTypeCode;

	// Account status: UNDEFINED | ACTIVE | SUSPENDED | DELETED | PENDING 
	public status: AccountStatusCode;

	// List of associated FeaturesGroup ids (for feature toggle) 
	public groups: string[];

	// When the account will be expired [Epoch milliseconds Timestamp] (0 means no expiration time 
	public expiredOn: number;

	// Additional user defined tags 
	public tags: string[];

	// List of custom attributes (key-value pairs) for user defined data 
	public labels: Tuple<string, string>[];

	// Account specific attributes 
	public settings: AccountSettings;

}

// New empty instance
export function NewAccount() : Account {
	let result : Account = new Account();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.name = '';
	result.externalId = '';
	result.providerAPN = '';
	result.description = '';
	result.type = 0;
	result.status = 0;
	result.groups = [];
	result.expiredOn = 0;
	result.tags = [];
	result.labels = [];
	result.settings = NewAccountSettings();
	return result;
}


