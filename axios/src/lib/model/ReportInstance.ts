
import { ReportSourceCode } from './ReportSourceCode';
import { ReportTypeCode } from './ReportTypeCode';
import { BaseEntityEx } from './BaseEntityEx';
import { Distribution } from './Distribution';
import { DeviceReport } from './DeviceReport';

import { NewDeviceReport } from '.';

// ReportInstance represents generated report
export class ReportInstance extends BaseEntityEx {

	// Account id 
	public accountId: string;

	// From period of generated report 
	public from: number;

	// To period of generated report 
	public to: number;

	// Deprecated: Shield index score (1-100) 
	public shieldexScore: number;

	// Deprecated: Devices distribution by status per report 
	public devicesDistributionByStatus: Distribution<number>;

	// Deprecated: Device report 
	public deviceReport: DeviceReport;

	// Deprecated: Alerts distribution by severity 
	public alertsDistributionBySeverity: Distribution<number>;

	// link to download report 
	public downloadLink: string;

	// report trigger source: Undefined, Ondemand or  Periodic 
	public reportTriggerSource: ReportSourceCode;

	// Report type 
	public reportType: ReportTypeCode;

	// Username triggered the report or empty if system triggered 
	public triggeredByUser: string;

	// will be populated with value of triggering Report’s id. 
	public triggeredByScheduler: string;

}

// New empty instance
export function NewReportInstance() : ReportInstance {
	let result : ReportInstance = new ReportInstance();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	result.accountId = '';
	result.from = 0;
	result.to = 0;
	result.shieldexScore = 0;
	result.deviceReport = NewDeviceReport();
	result.downloadLink = '';
	result.reportTriggerSource = 0;
	result.reportType = 0;
	result.triggeredByUser = '';
	result.triggeredByScheduler = '';
	return result;
}


