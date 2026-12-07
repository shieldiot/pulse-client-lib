
import { RuleCountThresholdConfig } from './RuleCountThresholdConfig';
import { SeverityTypeCode } from './SeverityTypeCode';

// RuleBasedSeverityConditionConfig is a set of severity types code configs
export class RuleBasedSeverityConditionConfig {

	// Severity type code 
	public severityType: SeverityTypeCode;

	// bias config 
	public bias: number;

	// 0 or more RuleCountThresholdConfig 
	public ruleConditionThresholdConfig: RuleCountThresholdConfig[];

	// Minimum number of different rule types 
	public ruleTypesThreshold: number;

    constructor(severityType?: SeverityTypeCode, bias?: number, ruleConditionThresholdConfig?: RuleCountThresholdConfig[], ruleTypesThreshold?: number) { 
        if (severityType !== undefined) { this.severityType = severityType; }
        if (bias !== undefined) { this.bias = bias; }
        if (ruleConditionThresholdConfig !== undefined) { this.ruleConditionThresholdConfig = ruleConditionThresholdConfig; }
        if (ruleTypesThreshold !== undefined) { this.ruleTypesThreshold = ruleTypesThreshold; }
    }

}

// New empty instance
export function NewRuleBasedSeverityConditionConfig() : RuleBasedSeverityConditionConfig {
	let result : RuleBasedSeverityConditionConfig = new RuleBasedSeverityConditionConfig();
	result.severityType = 0;
	result.bias = 0;
	result.ruleConditionThresholdConfig = [];
	result.ruleTypesThreshold = 0;
	return result;
}


