
import { DirectionContextCode } from './DirectionContextCode';
import { RegulatoryViolation } from './RegulatoryViolation';
import { MitreAttackCategory } from './MitreAttackCategory';
import { BaseEntity } from './BaseEntity';
import { InsightTypeCode } from './InsightTypeCode';
import { InsightStatusCode } from './InsightStatusCode';
import { SeverityTypeCode } from './SeverityTypeCode';

// Insight entity
// The Insight entity is a specific instance of Insight specification which is the result of a single run
// Insight is operational data (generated during the standard operation of the system) hence, it is saved in the Operational database (Elasticsearch) and has a life-cycle-policy
export class Insight extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id (leave empty to run insights on all streams) 
	public streamId: string;

	// Insight specification Id (from insight_spec table) 
	public specId: string;

	// Insight day (number representing a day in the format of: yyyymmdd) 
	public dayId: number;

	// Insight type: UNDEFINED | EVENTS | STATISTICS 
	public type: InsightTypeCode;

	// Insight status: UNDEFINED | INACTIVE | PENDING | ACTIVE 
	public status: InsightStatusCode;

	// The string representing the insight description in the UI 
	public description: string;

	// Linked objects for this insight 
	public links: string[];

	// Event severity: UNDEFINED | LOW | MEDIUM |  HIGH | ... 
	public severity: SeverityTypeCode;

	// Title : short description of insight 
	public title: string;

	// InsightDirectionContext: UNDEFINED | EVENT_LIST | DEVICE_LIST | EVENT_DETAILS | DEVICE_DETAILS 
	public insightDirectionContext: DirectionContextCode;

	// Richer, longer text for insight details view NEW FIELDS 
	public detailedDescription: string;

	// 
	public affectedDeviceIds: string[];

	// 
	public affectedAlertIds: string[];

	// 
	public recommendedActions: string[];

	// 
	public regulatoryViolations: RegulatoryViolation[];

	// 
	public mitreAttackCategories: MitreAttackCategory[];

	// 
	public affectedDeviceCount: number;

}

// New empty instance
export function NewInsight() : Insight {
	let result : Insight = new Insight();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.specId = '';
	result.dayId = 0;
	result.type = 0;
	result.status = 0;
	result.description = '';
	result.links = [];
	result.severity = 0;
	result.title = '';
	result.insightDirectionContext = 0;
	result.detailedDescription = '';
	result.affectedDeviceIds = [];
	result.affectedAlertIds = [];
	result.recommendedActions = [];
	result.regulatoryViolations = [];
	result.mitreAttackCategories = [];
	result.affectedDeviceCount = 0;
	return result;
}


