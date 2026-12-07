
import { SeverityConditionConfig } from './SeverityConditionConfig';
import { RuleCountThresholdConfig } from './RuleCountThresholdConfig';
import { RuleBasedSeverityConditionConfig } from './RuleBasedSeverityConditionConfig';
import { FloatInterval } from './FloatInterval';
import { Interval } from './Interval';

import { NewInterval, NewFloatInterval } from '.';

// DeviceScoreConfig is a set of parameters for device score config
export class DeviceScoreConfig {

	// device score alpha factor 
	public deviceScoreAlphaFactor: number;

	// occurrence threshold 
	public occurrenceThreshold: number;

	// ruleCount threshold 
	public ruleCountThreshold: number;

	// low weight alpha factor to use in device risk score calculation 
	public lowWeightAlphaFactor: number;

	// medium weight alpha factor to use in device risk score calculation 
	public mediumWeightAlphaFactor: number;

	// high weight alpha factor to use in device risk score calculation 
	public highWeightAlphaFactor: number;

	// critical weight alpha factor to use in device risk score calculation 
	public criticalWeightAlphaFactor: number;

	// high volume weight alpha factor to use in device risk score calculation 
	public highVolumeWeightAlphaFactor: number;

	// abnormal out ports alpha factor to use in device risk score calculation 
	public abnormalOutPortsAlphaFactor: number;

	// abnormal out endpoints alpha factor to use in device risk score calculation 
	public abnormalOutEndpointsAlphaFactor: number;

	// suspicious Ip alpha factor to use in device risk score calculation 
	public suspiciousIpAlphaFactor: number;

	// default range of the score for low severity 
	public defaultSeverityRange: Interval;

	// default severity factor 
	public defaultSeverityFactor: number;

	// 0 or more SeverityConditionConfig per severity 
	public severityConditionConfigs: SeverityConditionConfig[];

	// 0 or more RuleCountThresholdConfig 
	public ruleCountThresholdConfigs: RuleCountThresholdConfig[];

	// 0 or more RuleBasedSeverityConditionConfig 
	public ruleBasedSeverityConditionConfigs: RuleBasedSeverityConditionConfig[];

	// true if severity based , false if rule based 
	public isSeverityBased: boolean;

	// true if alert based , false if event based 
	public isAlertBased: boolean;

	// Half-life H in minutes 
	public decayHalfLifeMinutes: number;

	// Exponent beta for rarity weight 
	public rarityBeta: number;

	// median|fixed 
	public raritySmoothingKMode: string;

	// fixed K for smoothing 
	public raritySmoothingKFixed: number;

	// (min,max) clip for rarity weights 
	public rarityClip: FloatInterval;

	// byType|byTypeSeverity (reserved) 
	public rarityMode: string;

	// Weight for Low events Severity weights 
	public alphaLow: number;

	// Weight for Medium events 
	public alphaMedium: number;

	// Weight for High events 
	public alphaHigh: number;

	// Weight for Critical events 
	public alphaCritical: number;

	// Threshold to stay within Med band Band thresholds (presence and overflow) 
	public thMedEvents: number;

	// Threshold to stay within High band 
	public thHighEvents: number;

	// Threshold to stay within Critical band 
	public thCritEvents: number;

	// Threshold # of events to jump to Med band 
	public thLowToMedEvents: number;

	// Threshold # of types to jump to Med band 
	public thLowToMedTypes: number;

	// Threshold # of events to jump to High band 
	public thMedToHighEvents: number;

	// Threshold # of types to jump to High band 
	public thMedToHighTypes: number;

	// Threshold # of events to jump to Crit band 
	public thHighToCritEvents: number;

	// Threshold # of types to jump to Crit band 
	public thHighToCritTypes: number;

	// doesn't affect anything currently Calibration 
	public calibrationMode: string;

	// objectives of calibration within bands (low,med,high,crit) 
	public calibrationTargets: Record<string,any>;

	// calibration regularization (Not affecting anything currently) 
	public calibrationRegularization: number;

	// maximum score per severity, Safety and caps 
	public maxContributionPerTypeSeverity: number;

	// map of event types to rarity Learned parameters 
	public rarityWeights: Record<string,any>;

	// calibration results per band 
	public calibrationParams: Record<string,any>;

	// how many days to train on Admin 
	public trainingDays: number;

	// how many days to use when calculating score. 
	public scoringDays: number;

    constructor(deviceScoreAlphaFactor?: number, occurrenceThreshold?: number, ruleCountThreshold?: number, lowWeightAlphaFactor?: number, mediumWeightAlphaFactor?: number, highWeightAlphaFactor?: number, criticalWeightAlphaFactor?: number, highVolumeWeightAlphaFactor?: number, abnormalOutPortsAlphaFactor?: number, abnormalOutEndpointsAlphaFactor?: number, suspiciousIpAlphaFactor?: number, defaultSeverityRange?: Interval, defaultSeverityFactor?: number, severityConditionConfigs?: SeverityConditionConfig[], ruleCountThresholdConfigs?: RuleCountThresholdConfig[], ruleBasedSeverityConditionConfigs?: RuleBasedSeverityConditionConfig[], isSeverityBased?: boolean, isAlertBased?: boolean, decayHalfLifeMinutes?: number, rarityBeta?: number, raritySmoothingKMode?: string, raritySmoothingKFixed?: number, rarityClip?: FloatInterval, rarityMode?: string, alphaLow?: number, alphaMedium?: number, alphaHigh?: number, alphaCritical?: number, thMedEvents?: number, thHighEvents?: number, thCritEvents?: number, thLowToMedEvents?: number, thLowToMedTypes?: number, thMedToHighEvents?: number, thMedToHighTypes?: number, thHighToCritEvents?: number, thHighToCritTypes?: number, calibrationMode?: string, calibrationTargets?: Record<string,any>, calibrationRegularization?: number, maxContributionPerTypeSeverity?: number, rarityWeights?: Record<string,any>, calibrationParams?: Record<string,any>, trainingDays?: number, scoringDays?: number) { 
        if (deviceScoreAlphaFactor !== undefined) { this.deviceScoreAlphaFactor = deviceScoreAlphaFactor; }
        if (occurrenceThreshold !== undefined) { this.occurrenceThreshold = occurrenceThreshold; }
        if (ruleCountThreshold !== undefined) { this.ruleCountThreshold = ruleCountThreshold; }
        if (lowWeightAlphaFactor !== undefined) { this.lowWeightAlphaFactor = lowWeightAlphaFactor; }
        if (mediumWeightAlphaFactor !== undefined) { this.mediumWeightAlphaFactor = mediumWeightAlphaFactor; }
        if (highWeightAlphaFactor !== undefined) { this.highWeightAlphaFactor = highWeightAlphaFactor; }
        if (criticalWeightAlphaFactor !== undefined) { this.criticalWeightAlphaFactor = criticalWeightAlphaFactor; }
        if (highVolumeWeightAlphaFactor !== undefined) { this.highVolumeWeightAlphaFactor = highVolumeWeightAlphaFactor; }
        if (abnormalOutPortsAlphaFactor !== undefined) { this.abnormalOutPortsAlphaFactor = abnormalOutPortsAlphaFactor; }
        if (abnormalOutEndpointsAlphaFactor !== undefined) { this.abnormalOutEndpointsAlphaFactor = abnormalOutEndpointsAlphaFactor; }
        if (suspiciousIpAlphaFactor !== undefined) { this.suspiciousIpAlphaFactor = suspiciousIpAlphaFactor; }
        if (defaultSeverityRange !== undefined) { this.defaultSeverityRange = defaultSeverityRange; }
        if (defaultSeverityFactor !== undefined) { this.defaultSeverityFactor = defaultSeverityFactor; }
        if (severityConditionConfigs !== undefined) { this.severityConditionConfigs = severityConditionConfigs; }
        if (ruleCountThresholdConfigs !== undefined) { this.ruleCountThresholdConfigs = ruleCountThresholdConfigs; }
        if (ruleBasedSeverityConditionConfigs !== undefined) { this.ruleBasedSeverityConditionConfigs = ruleBasedSeverityConditionConfigs; }
        if (isSeverityBased !== undefined) { this.isSeverityBased = isSeverityBased; }
        if (isAlertBased !== undefined) { this.isAlertBased = isAlertBased; }
        if (decayHalfLifeMinutes !== undefined) { this.decayHalfLifeMinutes = decayHalfLifeMinutes; }
        if (rarityBeta !== undefined) { this.rarityBeta = rarityBeta; }
        if (raritySmoothingKMode !== undefined) { this.raritySmoothingKMode = raritySmoothingKMode; }
        if (raritySmoothingKFixed !== undefined) { this.raritySmoothingKFixed = raritySmoothingKFixed; }
        if (rarityClip !== undefined) { this.rarityClip = rarityClip; }
        if (rarityMode !== undefined) { this.rarityMode = rarityMode; }
        if (alphaLow !== undefined) { this.alphaLow = alphaLow; }
        if (alphaMedium !== undefined) { this.alphaMedium = alphaMedium; }
        if (alphaHigh !== undefined) { this.alphaHigh = alphaHigh; }
        if (alphaCritical !== undefined) { this.alphaCritical = alphaCritical; }
        if (thMedEvents !== undefined) { this.thMedEvents = thMedEvents; }
        if (thHighEvents !== undefined) { this.thHighEvents = thHighEvents; }
        if (thCritEvents !== undefined) { this.thCritEvents = thCritEvents; }
        if (thLowToMedEvents !== undefined) { this.thLowToMedEvents = thLowToMedEvents; }
        if (thLowToMedTypes !== undefined) { this.thLowToMedTypes = thLowToMedTypes; }
        if (thMedToHighEvents !== undefined) { this.thMedToHighEvents = thMedToHighEvents; }
        if (thMedToHighTypes !== undefined) { this.thMedToHighTypes = thMedToHighTypes; }
        if (thHighToCritEvents !== undefined) { this.thHighToCritEvents = thHighToCritEvents; }
        if (thHighToCritTypes !== undefined) { this.thHighToCritTypes = thHighToCritTypes; }
        if (calibrationMode !== undefined) { this.calibrationMode = calibrationMode; }
        if (calibrationTargets !== undefined) { this.calibrationTargets = calibrationTargets; }
        if (calibrationRegularization !== undefined) { this.calibrationRegularization = calibrationRegularization; }
        if (maxContributionPerTypeSeverity !== undefined) { this.maxContributionPerTypeSeverity = maxContributionPerTypeSeverity; }
        if (rarityWeights !== undefined) { this.rarityWeights = rarityWeights; }
        if (calibrationParams !== undefined) { this.calibrationParams = calibrationParams; }
        if (trainingDays !== undefined) { this.trainingDays = trainingDays; }
        if (scoringDays !== undefined) { this.scoringDays = scoringDays; }
    }

}

// New empty instance
export function NewDeviceScoreConfig() : DeviceScoreConfig {
	let result : DeviceScoreConfig = new DeviceScoreConfig();
	result.deviceScoreAlphaFactor = 0;
	result.occurrenceThreshold = 0;
	result.ruleCountThreshold = 0;
	result.lowWeightAlphaFactor = 0;
	result.mediumWeightAlphaFactor = 0;
	result.highWeightAlphaFactor = 0;
	result.criticalWeightAlphaFactor = 0;
	result.highVolumeWeightAlphaFactor = 0;
	result.abnormalOutPortsAlphaFactor = 0;
	result.abnormalOutEndpointsAlphaFactor = 0;
	result.suspiciousIpAlphaFactor = 0;
	result.defaultSeverityRange = NewInterval();
	result.defaultSeverityFactor = 0;
	result.severityConditionConfigs = [];
	result.ruleCountThresholdConfigs = [];
	result.ruleBasedSeverityConditionConfigs = [];
	result.isSeverityBased = false;
	result.isAlertBased = false;
	result.decayHalfLifeMinutes = 0;
	result.rarityBeta = 0;
	result.raritySmoothingKMode = '';
	result.raritySmoothingKFixed = 0;
	result.rarityClip = NewFloatInterval();
	result.rarityMode = '';
	result.alphaLow = 0;
	result.alphaMedium = 0;
	result.alphaHigh = 0;
	result.alphaCritical = 0;
	result.thMedEvents = 0;
	result.thHighEvents = 0;
	result.thCritEvents = 0;
	result.thLowToMedEvents = 0;
	result.thLowToMedTypes = 0;
	result.thMedToHighEvents = 0;
	result.thMedToHighTypes = 0;
	result.thHighToCritEvents = 0;
	result.thHighToCritTypes = 0;
	result.calibrationMode = '';
	result.calibrationRegularization = 0;
	result.maxContributionPerTypeSeverity = 0;
	result.trainingDays = 0;
	result.scoringDays = 0;
	return result;
}


