

// PublicTopologyDevicesParams request body for public topology distinct device count, device list and export
export class PublicTopologyDevicesParams {

	// Stream id 
	public streamId: string;

	// Target (row) ids "<svc_id>|<key>|<proto>/<port>|<ip>" 
	public targets: string[];

	// Snapshot day [epoch-ms, start-of-day UTC]; 0 => latest snapshot 
	public snapshotTime: number;

	// Sort descriptor (field name with suffix +/- for sort order) 
	public sort: string;

	// Page number (device list only) 
	public page: number;

	// Page size (device list only) 
	public size: number;

    constructor(streamId?: string, targets?: string[], snapshotTime?: number, sort?: string, page?: number, size?: number) { 
        if (streamId !== undefined) { this.streamId = streamId; }
        if (targets !== undefined) { this.targets = targets; }
        if (snapshotTime !== undefined) { this.snapshotTime = snapshotTime; }
        if (sort !== undefined) { this.sort = sort; }
        if (page !== undefined) { this.page = page; }
        if (size !== undefined) { this.size = size; }
    }

}

// New empty instance
export function NewPublicTopologyDevicesParams() : PublicTopologyDevicesParams {
	let result : PublicTopologyDevicesParams = new PublicTopologyDevicesParams();
	result.streamId = '';
	result.targets = [];
	result.snapshotTime = 0;
	result.sort = '';
	result.page = 0;
	result.size = 0;
	return result;
}


