

// AINetworkPositionAndTrafficAnalysis represents network position and traffic analysis
export class AINetworkPositionAndTrafficAnalysis {

	// e.g. "outbound from IoT devices" 
	public trafficDirection: string;

	// Whether IoT devices operate behind CG-NAT 
	public behindCgNat: boolean;

	// List of affected customer environments 
	public affectedNetworks: string[];

    constructor(trafficDirection?: string, behindCgNat?: boolean, affectedNetworks?: string[]) { 
        if (trafficDirection !== undefined) { this.trafficDirection = trafficDirection; }
        if (behindCgNat !== undefined) { this.behindCgNat = behindCgNat; }
        if (affectedNetworks !== undefined) { this.affectedNetworks = affectedNetworks; }
    }

}

// New empty instance
export function NewAINetworkPositionAndTrafficAnalysis() : AINetworkPositionAndTrafficAnalysis {
	let result : AINetworkPositionAndTrafficAnalysis = new AINetworkPositionAndTrafficAnalysis();
	result.trafficDirection = '';
	result.behindCgNat = false;
	result.affectedNetworks = [];
	return result;
}


