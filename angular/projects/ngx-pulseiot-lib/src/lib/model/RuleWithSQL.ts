
import { Rule } from './Rule';

// RuleWithSQL is an API response wrapper that extends the base Rule definition
// with an additional SQL field.
// The SQL field contains the BigQuery-compatible WHERE clause generated from
// the rule's MatchAll (AND) and MatchAny (OR) conditions, using the UDR → SQL grammar.
// This struct is used for API responses where consumers (UI, external services, tools)
// need to inspect or execute the SQL representation of a rule without modifying the rule itself.
// Note: The SQL field is computed at runtime and is not persisted in the database.
export class RuleWithSQL extends Rule {

	// 
	public sql: string;

}

// New empty instance
export function NewRuleWithSQL() : RuleWithSQL {
	let result : RuleWithSQL = new RuleWithSQL();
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


