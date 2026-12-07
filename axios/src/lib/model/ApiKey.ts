
import { Tuple } from './Tuple';
import { PermissionCode } from './PermissionCode';
import { BaseEntity } from './BaseEntity';

// ApiKey entity is a structure representing the source data fields encapsulated in the API key
export class ApiKey extends BaseEntity {

	// API Key name 
	public name: string;

	// Default session token TTL (in minutes), 0 means no TTL 
	public ttl: number;

	// Access Control List - list of accessible resources with permissions flags (1:Read, 2:Create, 4:Update, 8:Delete, 16:Action) 
	public acl: Tuple<string, PermissionCode>[];

	// Key version (for key rotation) 
	public version: number;

	// Flag to indicate if this a system key or user defined key 
	public systemKey: boolean;

	// Flag to indicate if the key is enabled 
	public enabled: boolean;

	// The API Key (this value is auto generated and not stored in the DB) 
	public key: string;

}

// New empty instance
export function NewApiKey() : ApiKey {
	let result : ApiKey = new ApiKey();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.name = '';
	result.ttl = 0;
	result.acl = [];
	result.version = 0;
	result.systemKey = false;
	result.enabled = false;
	result.key = '';
	return result;
}


