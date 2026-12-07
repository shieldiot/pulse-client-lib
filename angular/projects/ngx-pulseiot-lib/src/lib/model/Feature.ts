
import { FeatureCode } from './FeatureCode';
import { BaseEntity } from './BaseEntity';

// Feature represents a capability in the system
// It is used for the feature toggle mechanism
export class Feature extends BaseEntity {

	// Feature code 
	public code: FeatureCode;

	// Feature display name 
	public name: string;

}

// New empty instance
export function NewFeature() : Feature {
	let result : Feature = new Feature();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.code = 0;
	result.name = '';
	return result;
}


