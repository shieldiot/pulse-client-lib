
import { Rule } from './Rule';

// IdsRule is an API response wrapper that extends the base Rule definition
// with an additional SQL field for IDS rules.
export class IdsRule extends Rule {

	// 
	public sql: string;

}

// New empty instance
export function NewIdsRule() : IdsRule {
	let result : IdsRule = new IdsRule();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.name = '';
	result.type = 0;
	result.description = '';
	result.isSystemRule = false;
	result.isActiveRule = false;
	result.context = 0;
	result.idsRuleLines = [];
	result.idsGlobalThreashold = '';
	result.matchAll = [];
	result.matchAny = [];
	result.excludeIDs = [];
	result.excludeTags = [];
	result.excludeTypes = [];
	result.includeIDs = [];
	result.includeTags = [];
	result.includeTypes = [];
	result.timeWindowSec = 0;
	result.setEventType = 0;
	result.setEventSeverity = 0;
	result.lastAlertTimestamp = 0;
	result.alertsCount = 0;
	result.sql = '';
	return result;
}


