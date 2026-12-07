

// ShieldexConfig is a list of weights used for shieldex calculation based on the following formula:
// shieldex = 100 * max(1 - (weighted_risk / total_devices), 0) where weighted_risk is calculated as:
// weighted_risk =
// (lowRiskWeight  * low_risk_devices) +
// (mediumRiskWeight * medium_risk_devices) +
// (highRiskWeight * high_risk_devices) +
// (criticalRiskWeight * critical_risk_devices)
export class ShieldexConfig {

	// Deprecated: ALPHA_WEIGHT_FACTOR for shieldex calculation 
	public alphaWeightFactor: number;

	// Deprecated: PERCENT_FACTOR for shieldex calculation 
	public percentFactor: number;

	// Low risk devices weight 
	public lowRiskWeight: number;

	// Medium risk devices weight 
	public mediumRiskWeight: number;

	// High risk devices weight 
	public highRiskWeight: number;

	// Critical risk devices weight 
	public criticalRiskWeight: number;

    constructor(alphaWeightFactor?: number, percentFactor?: number, lowRiskWeight?: number, mediumRiskWeight?: number, highRiskWeight?: number, criticalRiskWeight?: number) { 
        if (alphaWeightFactor !== undefined) { this.alphaWeightFactor = alphaWeightFactor; }
        if (percentFactor !== undefined) { this.percentFactor = percentFactor; }
        if (lowRiskWeight !== undefined) { this.lowRiskWeight = lowRiskWeight; }
        if (mediumRiskWeight !== undefined) { this.mediumRiskWeight = mediumRiskWeight; }
        if (highRiskWeight !== undefined) { this.highRiskWeight = highRiskWeight; }
        if (criticalRiskWeight !== undefined) { this.criticalRiskWeight = criticalRiskWeight; }
    }

}

// New empty instance
export function NewShieldexConfig() : ShieldexConfig {
	let result : ShieldexConfig = new ShieldexConfig();
	result.alphaWeightFactor = 0;
	result.percentFactor = 0;
	result.lowRiskWeight = 0;
	result.mediumRiskWeight = 0;
	result.highRiskWeight = 0;
	result.criticalRiskWeight = 0;
	return result;
}


