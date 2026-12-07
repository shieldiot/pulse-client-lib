
import { BaseEntity } from './BaseEntity';

// StixCollection represents a per-account TAXII 2.1 collection of STIX indicators.
// One collection is created per STIX_TAXII Integration instance.
export class StixCollection extends BaseEntity {

	// Owner account 
	public accountId: string;

	// TAXII collection title (e.g., "<Account Name> Malicious IPs") 
	public title: string;

	// Human-readable description 
	public description: string;

	// TAXII media_types (default: ["application/stix+json;version=2.1"]) 
	public mediaTypes: string[];

	// bcrypt hash of the issued bearer token (persisted; never returned in TAXII responses) NOTE: no `,omitempty` on these two. The Postgres adapter keys its field→type map by the FULL json tag, so "tokenPrefix,omitempty" would not match a F("tokenPrefix") query filter — the field would be treated as a native column and the query would fail. TokenPrefix is queried by StixTaxiiService.ResolveCollectionByToken, so it MUST stay queryable. 
	public bearerTokenHash: string;

	// First 16 hex chars of SHA-256(token) — fast O(1) lookup index (persisted, queried) 
	public tokenPrefix: string;

	// TAXII api_root path segment (default: "default") 
	public apiRoot: string;

}

// New empty instance
export function NewStixCollection() : StixCollection {
	let result : StixCollection = new StixCollection();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.title = '';
	result.description = '';
	result.mediaTypes = [];
	result.bearerTokenHash = '';
	result.tokenPrefix = '';
	result.apiRoot = '';
	return result;
}


