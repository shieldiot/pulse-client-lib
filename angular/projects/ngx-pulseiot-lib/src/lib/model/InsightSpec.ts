
import { InsightStatusCode } from './InsightStatusCode';
import { BaseEntity } from './BaseEntity';

// InsightSpec (insight specifications) entity
// The InsightSpec entity is a link between account and stream Id to insight query.
export class InsightSpec extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id (leave empty to run insights on all streams) 
	public streamId: string;

	// Insight status: UNDEFINED | INACTIVE | PENDING | ACTIVE 
	public status: InsightStatusCode;

	// Insight query Id 
	public queryId: string;

	// Is Insight enabled (if disabled, it will not be calculated) 
	public enabled: boolean;

}

// New empty instance
export function NewInsightSpec() : InsightSpec {
	let result : InsightSpec = new InsightSpec();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.status = 0;
	result.queryId = '';
	result.enabled = false;
	return result;
}


