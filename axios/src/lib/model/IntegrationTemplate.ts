
import { IntegrationTypeCode } from './IntegrationTypeCode';
import { IntegrationTriggerCode } from './IntegrationTriggerCode';
import { TemplateParameter } from './TemplateParameter';
import { TemplateStep } from './TemplateStep';
import { BaseEntity } from './BaseEntity';

// IntegrationTemplate defines a vendor's multi-step workflow for integration.
// System-level entity: created and managed by system administrators only.
export class IntegrationTemplate extends BaseEntity {

	// e.g., "Check Point Quantum" 
	public name: string;

	// e.g., "checkpoint" 
	public vendor: string;

	// Delivery channel — inherited by Integration instances 
	public type: IntegrationTypeCode;

	// ACTION=Firewall, EVENT=Alert System 
	public trigger: IntegrationTriggerCode;

	// Human-readable description 
	public description: string;

	// Parameters user must fill in 
	public parameters: TemplateParameter[];

	// Ordered workflow steps 
	public steps: TemplateStep[];

	// Steps[MainStepIndex].IsMain must be true 
	public mainStepIndex: number;

	// Version of the template 
	public version: string;

	// Logo 
	public logo: string;

	// Favicon 
	public favicon: string;

	// If true, the account may have at most one integration instance derived from this template 
	public singleton: boolean;

	// true = system-managed template (e.g., STIX/TAXII Feed); vendor templates are false 
	public isSystem: boolean;

}

// New empty instance
export function NewIntegrationTemplate() : IntegrationTemplate {
	let result : IntegrationTemplate = new IntegrationTemplate();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.name = '';
	result.vendor = '';
	result.type = 0;
	result.trigger = 0;
	result.description = '';
	result.parameters = [];
	result.steps = [];
	result.mainStepIndex = 0;
	result.version = '';
	result.logo = '';
	result.favicon = '';
	result.singleton = false;
	result.isSystem = false;
	return result;
}


