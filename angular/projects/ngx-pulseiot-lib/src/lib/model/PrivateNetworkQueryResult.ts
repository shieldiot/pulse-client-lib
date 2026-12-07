
import { QueryCondition } from './QueryCondition';
import { BaseEntity } from './BaseEntity';

// PrivateNetworkQueryResult is the parsed result of a free-text AI query for the Private Network view:
// the validated rule-builder conditions, the parts that could not be expressed, and an optional note.
// It is a response DTO returned via rest.NewEntityResponse and is never persisted.
export class PrivateNetworkQueryResult extends BaseEntity {

	// Parsed, validated rule-builder conditions
	public conditions: QueryCondition[];

	// Parts of the request that could not be expressed as conditions
	public unmatched: string[];

	// Optional human-readable note
	public note: string;

}

// New empty instance
export function NewPrivateNetworkQueryResult() : PrivateNetworkQueryResult {
	let result : PrivateNetworkQueryResult = new PrivateNetworkQueryResult();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.conditions = [];
	result.unmatched = [];
	result.note = '';
	return result;
}

