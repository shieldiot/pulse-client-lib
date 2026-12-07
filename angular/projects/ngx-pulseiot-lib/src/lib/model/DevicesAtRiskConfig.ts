

// DevicesAtRiskConfig is int of minimal score for device to be at risk
export class DevicesAtRiskConfig {

	// Minimal score for device to be at risk 
	public minScore: number;

    constructor(minScore?: number) { 
        if (minScore !== undefined) { this.minScore = minScore; }
    }

}

// New empty instance
export function NewDevicesAtRiskConfig() : DevicesAtRiskConfig {
	let result : DevicesAtRiskConfig = new DevicesAtRiskConfig();
	result.minScore = 0;
	return result;
}


