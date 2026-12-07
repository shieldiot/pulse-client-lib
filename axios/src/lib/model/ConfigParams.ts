
import { ConfigParam } from './ConfigParam';
import { BaseEntity } from './BaseEntity';

// ConfigParams stores a list of configuration parameters
export class ConfigParams extends BaseEntity {

	// Configuration parameters 
	public params: ConfigParam[];

}

// New empty instance
export function NewConfigParams() : ConfigParams {
	let result : ConfigParams = new ConfigParams();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.params = [];
	return result;
}


