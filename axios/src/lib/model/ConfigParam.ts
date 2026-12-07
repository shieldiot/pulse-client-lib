
import { BaseEntity } from './BaseEntity';

// ConfigParam stores a key-value pair as a system configuration parameter
export class ConfigParam extends BaseEntity {

	// Configuration parameter type 
	public inputType: string;

	// Configuration group 
	public group: string;

	// Configuration parameter value 
	public value: string;

}

// New empty instance
export function NewConfigParam() : ConfigParam {
	let result : ConfigParam = new ConfigParam();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.inputType = '';
	result.group = '';
	result.value = '';
	return result;
}


