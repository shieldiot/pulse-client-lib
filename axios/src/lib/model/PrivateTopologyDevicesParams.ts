

// PrivateTopologyDevicesParams request body for distinct device count, device list and export
export class PrivateTopologyDevicesParams {

	// Stream id 
	public streamId: string;

	// Connection ids "<ip>|<direction>|<PROTOCOL>/<port>" 
	public connections: string[];

	// Snapshot day to query [epoch-ms, start-of-day UTC]; 0 => latest snapshot 
	public snapshotTime: number;

	// Sort descriptor (field name with suffix +/- for sort order) 
	public sort: string;

	// Page number (device list only) 
	public page: number;

	// Page size (device list only) 
	public size: number;

    constructor(streamId?: string, connections?: string[], snapshotTime?: number, sort?: string, page?: number, size?: number) { 
        if (streamId !== undefined) { this.streamId = streamId; }
        if (connections !== undefined) { this.connections = connections; }
        if (snapshotTime !== undefined) { this.snapshotTime = snapshotTime; }
        if (sort !== undefined) { this.sort = sort; }
        if (page !== undefined) { this.page = page; }
        if (size !== undefined) { this.size = size; }
    }

}

// New empty instance
export function NewPrivateTopologyDevicesParams() : PrivateTopologyDevicesParams {
	let result : PrivateTopologyDevicesParams = new PrivateTopologyDevicesParams();
	result.streamId = '';
	result.connections = [];
	result.snapshotTime = 0;
	result.sort = '';
	result.page = 0;
	result.size = 0;
	return result;
}


