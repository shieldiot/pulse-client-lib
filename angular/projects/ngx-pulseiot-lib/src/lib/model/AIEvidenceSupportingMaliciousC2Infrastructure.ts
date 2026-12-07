

// AIEvidenceSupportingMaliciousC2Infrastructure holds evidence points supporting malicious C2 classification
export class AIEvidenceSupportingMaliciousC2Infrastructure {

	// Focus on critical infrastructure (EV charging, parking systems) 
	public targetedIndustry: string;

	// IoT devices initiating connections suggests C2 communication 
	public outboundConnections: string;

	// Data center hosting fits typical C2 deployment patterns 
	public hostingProfile: string;

	// Scattered geolocation data may indicate infrastructure obfuscation 
	public geographicInconsistency: string;

    constructor(targetedIndustry?: string, outboundConnections?: string, hostingProfile?: string, geographicInconsistency?: string) { 
        if (targetedIndustry !== undefined) { this.targetedIndustry = targetedIndustry; }
        if (outboundConnections !== undefined) { this.outboundConnections = outboundConnections; }
        if (hostingProfile !== undefined) { this.hostingProfile = hostingProfile; }
        if (geographicInconsistency !== undefined) { this.geographicInconsistency = geographicInconsistency; }
    }

}

// New empty instance
export function NewAIEvidenceSupportingMaliciousC2Infrastructure() : AIEvidenceSupportingMaliciousC2Infrastructure {
	let result : AIEvidenceSupportingMaliciousC2Infrastructure = new AIEvidenceSupportingMaliciousC2Infrastructure();
	result.targetedIndustry = '';
	result.outboundConnections = '';
	result.hostingProfile = '';
	result.geographicInconsistency = '';
	return result;
}


