
import { AIEvidenceSupportingMaliciousC2Infrastructure } from './AIEvidenceSupportingMaliciousC2Infrastructure';
import { AIEvidenceAgainstLegitimateScannerHypothesis } from './AIEvidenceAgainstLegitimateScannerHypothesis';

import { NewAIEvidenceAgainstLegitimateScannerHypothesis, NewAIEvidenceSupportingMaliciousC2Infrastructure } from '.';

// AIAttributionAssessment represents evidence for and against various attribution hypotheses
export class AIAttributionAssessment {

	// Evidence against legitimate scanner hypothesis 
	public evidenceAgainstLegitimateScannerHypothesis: AIEvidenceAgainstLegitimateScannerHypothesis;

	// Evidence supporting malicious C2 infrastructure 
	public evidenceSupportingMaliciousC2Infrastructure: AIEvidenceSupportingMaliciousC2Infrastructure;

    constructor(evidenceAgainstLegitimateScannerHypothesis?: AIEvidenceAgainstLegitimateScannerHypothesis, evidenceSupportingMaliciousC2Infrastructure?: AIEvidenceSupportingMaliciousC2Infrastructure) { 
        if (evidenceAgainstLegitimateScannerHypothesis !== undefined) { this.evidenceAgainstLegitimateScannerHypothesis = evidenceAgainstLegitimateScannerHypothesis; }
        if (evidenceSupportingMaliciousC2Infrastructure !== undefined) { this.evidenceSupportingMaliciousC2Infrastructure = evidenceSupportingMaliciousC2Infrastructure; }
    }

}

// New empty instance
export function NewAIAttributionAssessment() : AIAttributionAssessment {
	let result : AIAttributionAssessment = new AIAttributionAssessment();
	result.evidenceAgainstLegitimateScannerHypothesis = NewAIEvidenceAgainstLegitimateScannerHypothesis();
	result.evidenceSupportingMaliciousC2Infrastructure = NewAIEvidenceSupportingMaliciousC2Infrastructure();
	return result;
}


