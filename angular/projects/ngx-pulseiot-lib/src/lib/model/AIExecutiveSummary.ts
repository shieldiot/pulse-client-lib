

// AIExecutiveSummary represents the executive summary section of AI event analysis
export class AIExecutiveSummary {

	// e.g. "LIKELY MALICIOUS" 
	public finalClassification: string;

	// e.g. "High Confidence" 
	public confidence: string;

	// Risk score in range 0.0-1.0 
	public riskScore: number;

	// e.g. "IMMEDIATE BLOCK with continuous monitoring" 
	public ActionRequired: string;

	// e.g. "414 incidents across 4 customer environments" 
	public incidentVolume: string;

	// e.g. "20+ unique IoT devices affected" 
	public deviceImpact: string;

    constructor(finalClassification?: string, confidence?: string, riskScore?: number, ActionRequired?: string, incidentVolume?: string, deviceImpact?: string) { 
        if (finalClassification !== undefined) { this.finalClassification = finalClassification; }
        if (confidence !== undefined) { this.confidence = confidence; }
        if (riskScore !== undefined) { this.riskScore = riskScore; }
        if (ActionRequired !== undefined) { this.ActionRequired = ActionRequired; }
        if (incidentVolume !== undefined) { this.incidentVolume = incidentVolume; }
        if (deviceImpact !== undefined) { this.deviceImpact = deviceImpact; }
    }

}

// New empty instance
export function NewAIExecutiveSummary() : AIExecutiveSummary {
	let result : AIExecutiveSummary = new AIExecutiveSummary();
	result.finalClassification = '';
	result.confidence = '';
	result.riskScore = 0;
	result.ActionRequired = '';
	result.incidentVolume = '';
	result.deviceImpact = '';
	return result;
}


