
import { AINetworkPositionAndTrafficAnalysis } from './AINetworkPositionAndTrafficAnalysis';
import { AIBehavioralPatterns } from './AIBehavioralPatterns';

import { NewAINetworkPositionAndTrafficAnalysis, NewAIBehavioralPatterns } from '.';

// AIContextReasoning represents contextual reasoning with network and behavioral analysis
export class AIContextReasoning {

	// Network position and traffic analysis 
	public networkPositionAndTrafficAnalysis: AINetworkPositionAndTrafficAnalysis;

	// Observed behavioral patterns 
	public behavioralPatterns: AIBehavioralPatterns;

    constructor(networkPositionAndTrafficAnalysis?: AINetworkPositionAndTrafficAnalysis, behavioralPatterns?: AIBehavioralPatterns) { 
        if (networkPositionAndTrafficAnalysis !== undefined) { this.networkPositionAndTrafficAnalysis = networkPositionAndTrafficAnalysis; }
        if (behavioralPatterns !== undefined) { this.behavioralPatterns = behavioralPatterns; }
    }

}

// New empty instance
export function NewAIContextReasoning() : AIContextReasoning {
	let result : AIContextReasoning = new AIContextReasoning();
	result.networkPositionAndTrafficAnalysis = NewAINetworkPositionAndTrafficAnalysis();
	result.behavioralPatterns = NewAIBehavioralPatterns();
	return result;
}


