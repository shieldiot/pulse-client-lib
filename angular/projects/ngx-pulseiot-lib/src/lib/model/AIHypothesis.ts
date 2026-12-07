

// AIHypothesis represents a single ranked hypothesis in the analysis
export class AIHypothesis {

	// Hypothesis description, e.g. "Malicious C2 Infrastructure" 
	public description: string;

	// Likelihood score in range 0.0-1.0 
	public likelihood: number;

	// Reasoning behind the likelihood score 
	public justification: string;

    constructor(description?: string, likelihood?: number, justification?: string) { 
        if (description !== undefined) { this.description = description; }
        if (likelihood !== undefined) { this.likelihood = likelihood; }
        if (justification !== undefined) { this.justification = justification; }
    }

}

// New empty instance
export function NewAIHypothesis() : AIHypothesis {
	let result : AIHypothesis = new AIHypothesis();
	result.description = '';
	result.likelihood = 0;
	result.justification = '';
	return result;
}


