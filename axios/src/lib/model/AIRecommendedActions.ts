

// AIRecommendedActions represents tiered recommended actions (long-term actions excluded)
export class AIRecommendedActions {

	// Immediate actions (0-4 hours) 
	public immediate: string[];

	// Short-term actions (1-7 days) 
	public shortTerm: string[];

	// Medium-term actions (1-4 weeks) 
	public mediumTerm: string[];

    constructor(immediate?: string[], shortTerm?: string[], mediumTerm?: string[]) { 
        if (immediate !== undefined) { this.immediate = immediate; }
        if (shortTerm !== undefined) { this.shortTerm = shortTerm; }
        if (mediumTerm !== undefined) { this.mediumTerm = mediumTerm; }
    }

}

// New empty instance
export function NewAIRecommendedActions() : AIRecommendedActions {
	let result : AIRecommendedActions = new AIRecommendedActions();
	result.immediate = [];
	result.shortTerm = [];
	result.mediumTerm = [];
	return result;
}


