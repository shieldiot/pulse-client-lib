

// AIInfrastructureAnalysis represents infrastructure details of a source IP
export class AIInfrastructureAnalysis {

	// Internet Service Provider name 
	public isp: string;

	// e.g. "Data Center/Web Hosting/Transit" 
	public usageType: string;

	// Country/city geolocation information 
	public geolocation: string;

	// Threat score in range 0.0-1.0 
	public threatScore: number;

	// Probability score 0.0-1.0 
	public probabilityRating: number;

    constructor(isp?: string, usageType?: string, geolocation?: string, threatScore?: number, probabilityRating?: number) { 
        if (isp !== undefined) { this.isp = isp; }
        if (usageType !== undefined) { this.usageType = usageType; }
        if (geolocation !== undefined) { this.geolocation = geolocation; }
        if (threatScore !== undefined) { this.threatScore = threatScore; }
        if (probabilityRating !== undefined) { this.probabilityRating = probabilityRating; }
    }

}

// New empty instance
export function NewAIInfrastructureAnalysis() : AIInfrastructureAnalysis {
	let result : AIInfrastructureAnalysis = new AIInfrastructureAnalysis();
	result.isp = '';
	result.usageType = '';
	result.geolocation = '';
	result.threatScore = 0;
	result.probabilityRating = 0;
	return result;
}


