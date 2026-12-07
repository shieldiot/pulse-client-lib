
import { Distribution } from './Distribution';

// MaliciousIpCard model represents a group of elements of Suspicious IP card
export class MaliciousIpCard {

	// Malicious IP 
	public maliciousIp: string;

	// Malicious IP DNS name 
	public maliciousIpDns: string;

	// Country code 
	public countryCode: string;

	// Ip description 
	public ipDescription: string;

	// Last event  timestamp [Epoch milliseconds Timestamp] 
	public lastEventTime: number;

	// List of attack categories 
	public attackCategories: string[];

	// Number of devices 
	public numberOfDevices: number;

	// Events BySeverityBreakdown 
	public eventsBySeverityBreakdown: Distribution<number>;

    constructor(maliciousIp?: string, maliciousIpDns?: string, countryCode?: string, ipDescription?: string, lastEventTime?: number, attackCategories?: string[], numberOfDevices?: number, eventsBySeverityBreakdown?: Distribution<number>) { 
        if (maliciousIp !== undefined) { this.maliciousIp = maliciousIp; }
        if (maliciousIpDns !== undefined) { this.maliciousIpDns = maliciousIpDns; }
        if (countryCode !== undefined) { this.countryCode = countryCode; }
        if (ipDescription !== undefined) { this.ipDescription = ipDescription; }
        if (lastEventTime !== undefined) { this.lastEventTime = lastEventTime; }
        if (attackCategories !== undefined) { this.attackCategories = attackCategories; }
        if (numberOfDevices !== undefined) { this.numberOfDevices = numberOfDevices; }
        if (eventsBySeverityBreakdown !== undefined) { this.eventsBySeverityBreakdown = eventsBySeverityBreakdown; }
    }

}

// New empty instance
export function NewMaliciousIpCard() : MaliciousIpCard {
	let result : MaliciousIpCard = new MaliciousIpCard();
	result.maliciousIp = '';
	result.maliciousIpDns = '';
	result.countryCode = '';
	result.ipDescription = '';
	result.lastEventTime = 0;
	result.attackCategories = [];
	result.numberOfDevices = 0;
	return result;
}


