
import { MitreAttackCategory } from './MitreAttackCategory';
import { BaseEntity } from './BaseEntity';
import { InsightCategoryCode } from './InsightCategoryCode';
import { InsightRecurrenceCode } from './InsightRecurrenceCode';
import { InsightTypeCode } from './InsightTypeCode';
import { InsightStatusCode } from './InsightStatusCode';
import { SeverityTypeCode } from './SeverityTypeCode';
import { DirectionContextCode } from './DirectionContextCode';
import { RegulatoryViolation } from './RegulatoryViolation';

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

	// Insight status: UNDEFINED | INACTIVE | PENDING | ACTIVE | DELETED 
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

	// Id of the finding this insight reports 
	public findingId: string;

	// Kind of problem: UNDEFINED | C2 | EXFILTRATION | ... 
	public category: InsightCategoryCode;

	// The one IP, internal ip:port or domain the insight is about (empty if none or several) 
	public primaryIndicator: string;

	// Relation to earlier reports: UNDEFINED | NEW | RECURRING | REAPPEARED 
	public recurrence: InsightRecurrenceCode;

	// First day the finding was reported (yyyymmdd) 
	public firstSeenDayId: number;

	// Number of days the finding was seen, including this one 
	public timesSeen: number;

	// Severity of the previous report 
	public previousSeverity: SeverityTypeCode;

	// Severity as rated by the AI, before any user change 
	public modelSeverity: SeverityTypeCode;

	// Why the insight has this severity, empty if it is the AI's severity 
	public severityReason: string;

	// User who deleted the insight 
	public deletedBy: string;

	// Time of the delete (0 = not deleted) 
	public deletedOn: number;

	// Optional reason given by the user 
	public deleteReason: string;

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
	result.findingId = '';
	result.category = 0;
	result.primaryIndicator = '';
	result.recurrence = 0;
	result.firstSeenDayId = 0;
	result.timesSeen = 0;
	result.previousSeverity = 0;
	result.modelSeverity = 0;
	result.severityReason = '';
	result.deletedBy = '';
	result.deletedOn = 0;
	result.deleteReason = '';
	return result;
}


