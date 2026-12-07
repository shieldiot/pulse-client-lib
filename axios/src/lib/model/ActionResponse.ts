
import { BaseRestResponse } from './BaseRestResponse';

// ActionResponse message is returned for any action on entity with no return data (e.d. delete)
export class ActionResponse extends BaseRestResponse {

	// The entity key (Id) 
	public key: string;

	// Additional data 
	public data: string;

}

// New empty instance
export function NewActionResponse() : ActionResponse {
	let result : ActionResponse = new ActionResponse();
	result.code = 0;
	result.error = '';
	result.key = '';
	result.data = '';
	return result;
}


