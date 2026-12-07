
import { FeatureCode } from './FeatureCode';
import { BaseEntity } from './BaseEntity';

// FeaturesGroup group represents a group of capabilities in the system
// It is used for the feature toggle mechanism
export class FeaturesGroup extends BaseEntity {

	// Features group display name 
	public name: string;

	// List of features 
	public features: FeatureCode[];

}

// New empty instance
export function NewFeaturesGroup() : FeaturesGroup {
	let result : FeaturesGroup = new FeaturesGroup();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.name = '';
	result.features = [];
	return result;
}


