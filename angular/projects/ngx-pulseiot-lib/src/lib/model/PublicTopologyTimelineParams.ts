

// PublicTopologyTimelineParams request body for public topology sessions per day
export class PublicTopologyTimelineParams {

	// Stream id 
	public streamId: string;

	// Target (row) ids "<svc_id>|<key>|<proto>/<port>|<ip>" 
	public targets: string[];

	// Snapshot day the series ends on [epoch-ms, start-of-day UTC]; 0 => latest snapshot 
	public snapshotTime: number;

	// Number of days back, including the snapshot day 
	public days: number;

    constructor(streamId?: string, targets?: string[], snapshotTime?: number, days?: number) { 
        if (streamId !== undefined) { this.streamId = streamId; }
        if (targets !== undefined) { this.targets = targets; }
        if (snapshotTime !== undefined) { this.snapshotTime = snapshotTime; }
        if (days !== undefined) { this.days = days; }
    }

}

// New empty instance
export function NewPublicTopologyTimelineParams() : PublicTopologyTimelineParams {
	let result : PublicTopologyTimelineParams = new PublicTopologyTimelineParams();
	result.streamId = '';
	result.targets = [];
	result.snapshotTime = 0;
	result.days = 0;
	return result;
}


