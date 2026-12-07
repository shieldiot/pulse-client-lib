
import { AIInfrastructureAnalysis } from './AIInfrastructureAnalysis';

import { NewAIInfrastructureAnalysis } from '.';

// AICrossCorrelationAnalysis represents source cross-correlation findings
export class AICrossCorrelationAnalysis {

	// Infrastructure details of the source IP 
	public infrastructureAnalysis: AIInfrastructureAnalysis;

	// Summary of key findings from multi-source intelligence 
	public keyFindings: string;

    constructor(infrastructureAnalysis?: AIInfrastructureAnalysis, keyFindings?: string) { 
        if (infrastructureAnalysis !== undefined) { this.infrastructureAnalysis = infrastructureAnalysis; }
        if (keyFindings !== undefined) { this.keyFindings = keyFindings; }
    }

}

// New empty instance
export function NewAICrossCorrelationAnalysis() : AICrossCorrelationAnalysis {
	let result : AICrossCorrelationAnalysis = new AICrossCorrelationAnalysis();
	result.infrastructureAnalysis = NewAIInfrastructureAnalysis();
	result.keyFindings = '';
	return result;
}


