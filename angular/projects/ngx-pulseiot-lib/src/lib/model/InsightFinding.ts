
import { InsightCategoryCode } from './InsightCategoryCode';
import { SeverityTypeCode } from './SeverityTypeCode';
import { BaseEntity } from './BaseEntity';

// InsightFinding entity
// A finding is one security problem on one stream. Every daily insight about that problem points to the same finding,
// so a user's delete or severity change also applies to later insights.
// Two services write to the same row, each only its own fields and by field name. Therefore, no field has omitempty:
// a key that is missing in the stored document can't be set later.
export class InsightFinding extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// The one IP, internal ip:port or domain the finding is about (empty if none or several) 
	public primaryIndicator: string;

	// Last title shown to users 
	public title: string;

	// Last short description shown to users 
	public description: string;

	// Kind of problem: UNDEFINED | C2 | EXFILTRATION | ... 
	public category: InsightCategoryCode;

	// Fingerprints of all insights recognised as this finding 
	public fingerprints: string[];

	// All IPs and domains that users saw for this finding 
	public indicators: string[];

	// Affected devices of the last report (limited) 
	public deviceIds: string[];

	// First day the finding was reported (yyyymmdd) 
	public firstSeenDayId: number;

	// Last day the finding was reported (yyyymmdd) 
	public lastSeenDayId: number;

	// Number of days the finding was seen 
	public timesSeen: number;

	// Number of days a repeat was hidden from users 
	public hiddenCount: number;

	// Last day a repeat was hidden (yyyymmdd) 
	public lastHiddenDayId: number;

	// First day the AI rated the finding above the severity base of the user's decision (0 = not above) 
	public raisedDayId: number;

	// Severity of the last report as shown to users 
	public lastSeverity: SeverityTypeCode;

	// Time of the last report shown to users, to see whether they changed the severity since 
	public lastShownOn: number;

	// Severity of the last report as rated by the AI 
	public lastModelSeverity: SeverityTypeCode;

	// Id of the last insight about this finding 
	public lastInsightId: string;

	// Last time the finding came back after a delete 
	public reopenedOn: number;

	// Day of the insight with which the finding last came back (yyyymmdd) 
	public reopenedDayId: number;

	// Generated sentence that tells users why the finding last came back 
	public reopenReason: string;

	// Severity that users saw last on a day before LastSeenDayId (UNDEFINED = none) 
	public previousSeverity: SeverityTypeCode;

	// Scale of the stored ratings: 0 = chosen by the AI, 1 = rules (SHIEL-7534) 
	public severityScale: number;

	// Severity set by a user (UNDEFINED = none) 
	public userSeverity: SeverityTypeCode;

	// The AI's rating when the user changed the severity 
	public userSeverityBase: SeverityTypeCode;

	// The AI's rating when the user deleted the finding 
	public deletedSeverity: SeverityTypeCode;

	// User who changed the severity 
	public userSeverityBy: string;

	// User who deleted the finding 
	public deletedBy: string;

	// Optional reason given by the user 
	public deleteReason: string;

	// The deleted Insight as JSON (parse it before use), or "" if there is none 
	public deletedInsight: string;

	// User who restored the finding 
	public restoredBy: string;

	// Time of the severity change 
	public userSeverityOn: number;

	// Time of the last delete (0 = never deleted, or restored) 
	public deletedOn: number;

	// Time of the last restore 
	public restoredOn: number;

	// Ids of the insights hidden by the delete 
	public deletedInsightIds: string[];

}

// New empty instance
export function NewInsightFinding() : InsightFinding {
	let result : InsightFinding = new InsightFinding();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.primaryIndicator = '';
	result.title = '';
	result.description = '';
	result.category = 0;
	result.fingerprints = [];
	result.indicators = [];
	result.deviceIds = [];
	result.firstSeenDayId = 0;
	result.lastSeenDayId = 0;
	result.timesSeen = 0;
	result.hiddenCount = 0;
	result.lastHiddenDayId = 0;
	result.raisedDayId = 0;
	result.lastSeverity = 0;
	result.lastShownOn = 0;
	result.lastModelSeverity = 0;
	result.lastInsightId = '';
	result.reopenedOn = 0;
	result.reopenedDayId = 0;
	result.reopenReason = '';
	result.previousSeverity = 0;
	result.severityScale = 0;
	result.userSeverity = 0;
	result.userSeverityBase = 0;
	result.deletedSeverity = 0;
	result.userSeverityBy = '';
	result.deletedBy = '';
	result.deleteReason = '';
	result.deletedInsight = '';
	result.restoredBy = '';
	result.userSeverityOn = 0;
	result.deletedOn = 0;
	result.restoredOn = 0;
	result.deletedInsightIds = [];
	return result;
}


