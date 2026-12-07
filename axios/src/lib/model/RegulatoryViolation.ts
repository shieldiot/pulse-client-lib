

// RegulatoryViolation captures a specific regulation clause related to the Insight.
export class RegulatoryViolation {

	// Name/title of the regulation document (e.g., "GDPR", "HIPAA", "NIST 800-53") 
	public title: string;

	// Clause/section identifier 
	public clause: string;

	// Summary of the clause’s relevance to this Insight 
	public description: string;

	// Canonical URL to the source document/section 
	public sourceLink: string;

    constructor(title?: string, clause?: string, description?: string, sourceLink?: string) { 
        if (title !== undefined) { this.title = title; }
        if (clause !== undefined) { this.clause = clause; }
        if (description !== undefined) { this.description = description; }
        if (sourceLink !== undefined) { this.sourceLink = sourceLink; }
    }

}

// New empty instance
export function NewRegulatoryViolation() : RegulatoryViolation {
	let result : RegulatoryViolation = new RegulatoryViolation();
	result.title = '';
	result.clause = '';
	result.description = '';
	result.sourceLink = '';
	return result;
}


