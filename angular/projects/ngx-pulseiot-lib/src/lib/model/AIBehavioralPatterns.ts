

// AIBehavioralPatterns represents observed behavioral patterns
export class AIBehavioralPatterns {

	// Activity timeline description 
	public timeline: string;

	// Description of peak activity period 
	public peakActivity: string;

	// Types of devices affected 
	public deviceTypes: string;

	// Consistency of threat signatures across incidents 
	public consistency: string;

    constructor(timeline?: string, peakActivity?: string, deviceTypes?: string, consistency?: string) { 
        if (timeline !== undefined) { this.timeline = timeline; }
        if (peakActivity !== undefined) { this.peakActivity = peakActivity; }
        if (deviceTypes !== undefined) { this.deviceTypes = deviceTypes; }
        if (consistency !== undefined) { this.consistency = consistency; }
    }

}

// New empty instance
export function NewAIBehavioralPatterns() : AIBehavioralPatterns {
	let result : AIBehavioralPatterns = new AIBehavioralPatterns();
	result.timeline = '';
	result.peakActivity = '';
	result.deviceTypes = '';
	result.consistency = '';
	return result;
}


