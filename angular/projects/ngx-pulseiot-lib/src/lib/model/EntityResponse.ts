
import { BaseRestResponse } from './BaseRestResponse';

// EntityResponse message is returned for any create/update action on entity
export class EntityResponse<T> extends BaseRestResponse {

	// The entity 
	public entity: T;

}

// New empty instance



