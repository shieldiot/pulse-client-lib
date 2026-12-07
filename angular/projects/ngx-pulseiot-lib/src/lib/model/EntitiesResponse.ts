
import { BaseRestResponse } from './BaseRestResponse';

// EntitiesResponse message is returned for any action returning multiple entities
export class EntitiesResponse<T> extends BaseRestResponse {

	// Current page (Bulk) number 
	public page: number;

	// Size of page (items in bulk) 
	public size: number;

	// Total number of pages 
	public pages: number;

	// Total number of items in the query 
	public total: number;

	// List of objects in the current result set 
	public list: T[];

}

// New empty instance



