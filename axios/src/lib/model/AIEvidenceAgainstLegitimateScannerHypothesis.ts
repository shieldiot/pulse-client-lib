

// AIEvidenceAgainstLegitimateScannerHypothesis holds evidence points against a legitimate scanner classification
export class AIEvidenceAgainstLegitimateScannerHypothesis {

	// Legitimate scanners typically show mixed/disputed classifications across feeds 
	public multiFeedConsensus: string;

	// Duration and consistency of targeting specific IoT infrastructure 
	public persistentTargeting: string;

	// Hosting provider profile associated with malicious infrastructure 
	public infrastructureType: string;

	// Identical threat signatures across all incidents 
	public behavioralConsistency: string;

    constructor(multiFeedConsensus?: string, persistentTargeting?: string, infrastructureType?: string, behavioralConsistency?: string) { 
        if (multiFeedConsensus !== undefined) { this.multiFeedConsensus = multiFeedConsensus; }
        if (persistentTargeting !== undefined) { this.persistentTargeting = persistentTargeting; }
        if (infrastructureType !== undefined) { this.infrastructureType = infrastructureType; }
        if (behavioralConsistency !== undefined) { this.behavioralConsistency = behavioralConsistency; }
    }

}

// New empty instance
export function NewAIEvidenceAgainstLegitimateScannerHypothesis() : AIEvidenceAgainstLegitimateScannerHypothesis {
	let result : AIEvidenceAgainstLegitimateScannerHypothesis = new AIEvidenceAgainstLegitimateScannerHypothesis();
	result.multiFeedConsensus = '';
	result.persistentTargeting = '';
	result.infrastructureType = '';
	result.behavioralConsistency = '';
	return result;
}


