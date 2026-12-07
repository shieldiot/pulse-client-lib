

// PrivateTopologyTimelineParams request body for sessions per day
export class PrivateTopologyTimelineParams {

	// Stream id 
	public streamId: string;

	// Connection ids "<ip>|<direction>|<PROTOCOL>/<port>" 
	public connections: string[];

	// Snapshot day the series ends on [epoch-ms, start-of-day UTC]; 0 => latest snapshot 
	public snapshotTime: number;

	// Number of days back, including the snapshot day 
	public days: number;

    constructor(streamId?: string, connections?: string[], snapshotTime?: number, days?: number) { 
        if (streamId !== undefined) { this.streamId = streamId; }
        if (connections !== undefined) { this.connections = connections; }
        if (snapshotTime !== undefined) { this.snapshotTime = snapshotTime; }
        if (days !== undefined) { this.days = days; }
    }

}

// New empty instance
export function NewPrivateTopologyTimelineParams() : PrivateTopologyTimelineParams {
	let result : PrivateTopologyTimelineParams = new PrivateTopologyTimelineParams();
	result.streamId = '';
	result.connections = [];
	result.snapshotTime = 0;
	result.days = 0;
	return result;
}


