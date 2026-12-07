
import { HttpMethodCode } from './HttpMethodCode';
import { Tuple } from './Tuple';
import { EventTypeCode } from './EventTypeCode';
import { SeverityTypeCode } from './SeverityTypeCode';
import { DeviceActionCode } from './DeviceActionCode';
import { BaseEntity } from './BaseEntity';
import { IntegrationTypeCode } from './IntegrationTypeCode';
import { IntegrationTriggerCode } from './IntegrationTriggerCode';

// Integration entity defines technical integration to third party
export class Integration extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id (leave empty to apply on all streams) 
	public streamId: string;

	// Integration type (HTTP | HTTPS | SMTP | EMAIL  ...) 
	public type: IntegrationTypeCode;

	// Integration trigger (EVENT | ACTION ...) 
	public trigger: IntegrationTriggerCode;

	// Integration name 
	public name: string;

	// Is integration enabled 
	public enabled: boolean;

	// Host name or ip address (applicable for all protocols) 
	public host: string;

	// Port number (applicable for all protocols) 
	public port: number;

	// User (applicable for all protocols) 
	public user: string;

	// Password (applicable for all protocols) 
	public password: string;

	// HTTP protocol URL path (applicable for http/https protocols) 
	public url: string;

	// HTTP protocol method: GET | POST | PUT | PATCH | DELETE (applicable for http/https protocols) 
	public method: HttpMethodCode;

	// HTTP protocol Headers (applicable for http/https protocols) 
	public headers: Tuple<string, string>[];

	// Message content mime type 
	public mimeType: string;

	// SMTP/EMAIL protocol List of recipients 
	public recipients: string[];

	// SMTP/EMAIL protocol Message subject template 
	public subject: string;

	// Message body template 
	public body: string;

	// SMTP/EMAIL sender (will be: system@pulseiot.io if it si empty) 
	public from: string;

	// Activate integration only if the event object type code is in the list (empty list means no filter) 
	public eventTypes: EventTypeCode[];

	// Activate integration only if the event severity matching this value 
	public eventSeverity: SeverityTypeCode;

	// Activate integration only for specific action (applicable for Trigger = ACTION) 
	public preventiveAction: DeviceActionCode;

	// References IntegrationTemplate.Id (empty = custom/legacy single-step) 
	public templateId: string;

	// Values for the template's required parameters 
	public parameterValues: Record<string,any>;

	// References StixCollection.Id (set only when Type=STIX_TAXII) 
	public collectionId: string;

	// true = system-level integration (AccountId is empty; e.g. the singleton STIX/TAXII feed) 
	public isSystem: boolean;

}

// New empty instance
export function NewIntegration() : Integration {
	let result : Integration = new Integration();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.type = 0;
	result.trigger = 0;
	result.name = '';
	result.enabled = false;
	result.host = '';
	result.port = 0;
	result.user = '';
	result.password = '';
	result.url = '';
	result.method = 0;
	result.headers = [];
	result.mimeType = '';
	result.recipients = [];
	result.subject = '';
	result.body = '';
	result.from = '';
	result.eventTypes = [];
	result.eventSeverity = 0;
	result.preventiveAction = 0;
	result.templateId = '';
	result.collectionId = '';
	result.isSystem = false;
	return result;
}


