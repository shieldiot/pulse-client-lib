
import { FeatureCode } from './FeatureCode';
import { Account } from './Account';

import { NewAccountSettings } from '.';

// AccountDTO includes additional data for display
export class AccountDTO extends Account {

	// List of all features from all the groups 
	public features: FeatureCode[];

}

// New empty instance
export function NewAccountDTO() : AccountDTO {
	let result : AccountDTO = new AccountDTO();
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
	result.features = [];
	return result;
}


