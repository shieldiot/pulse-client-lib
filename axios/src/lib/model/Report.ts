
import { TimeFrame } from './TimeFrame';
import { BaseEntity } from './BaseEntity';
import { ReportTypeCode } from './ReportTypeCode';

import { NewTimeFrame } from '.';

// Report represents a system generated and scheduled report
export class Report extends BaseEntity {

	// Account id 
	public accountId: string;

	// User id who owns the report 
	public userId: string;

	// Schedule report name 
	public name: string;

	// Crontab (6 space-separated fields: sec, min, hour, day, month, dayOfWeek) syntax (https://en.wikipedia.org/wiki/Cron) 
	public cron: string;

	// EMAIL recipients list 
	public recipients: string[];

	// Report type (COMPLIANCE | DEVICES | EVENTS ...) 
	public reportType: ReportTypeCode;

	// Absolute or relative time (epoch time milliseconds) to define start time and end time 
	public period: TimeFrame;

	// Toggle to define whether report scheduler is enabled/disable 
	public status: boolean;

	// Toggle to define whether created report instance should be sent by email to recipients 
	public receiveViaMail: boolean;

}

// New empty instance
export function NewReport() : Report {
	let result : Report = new Report();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.userId = '';
	result.name = '';
	result.cron = '';
	result.recipients = [];
	result.reportType = 0;
	result.period = NewTimeFrame();
	result.status = false;
	result.receiveViaMail = false;
	return result;
}


