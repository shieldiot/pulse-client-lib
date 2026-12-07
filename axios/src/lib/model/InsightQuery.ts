
import { BaseEntity } from './BaseEntity';
import { InsightSourceCode } from './InsightSourceCode';
import { InsightTypeCode } from './InsightTypeCode';
import { DirectionContextCode } from './DirectionContextCode';

// InsightQuery (insight query) entity
// The InsightQuery entity is a definition of insight query to execute periodically in order to generate "insights" for the users.
export class InsightQuery extends BaseEntity {

	// Insight source: DEFAULT | USAGE | EVENT | ALERT 
	public source: InsightSourceCode;

	// Insight type: UNDEFINED | EVENTS | STATISTICS 
	public type: InsightTypeCode;

	// Templated string to show the description in the UI 
	public description: string;

	// Insight query definition (KQL) 
	public query: string;

	// InsightDirectionContext: UNDEFINED | EVENT_LIST | DEVICE_LIST | EVENT_DETAILS | DEVICE_DETAILS 
	public insightDirectionContext: DirectionContextCode;

	// Insight UI query definition . query to use from API as response to UI on clickable insight 
	public uiquery: string;

	// Is default query to use for new accounts 
	public isDefault: boolean;

}

// New empty instance
export function NewInsightQuery() : InsightQuery {
	let result : InsightQuery = new InsightQuery();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.source = 0;
	result.type = 0;
	result.description = '';
	result.query = '';
	result.insightDirectionContext = 0;
	result.uiquery = '';
	result.isDefault = false;
	return result;
}


