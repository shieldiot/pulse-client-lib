
import { ZScore } from './ZScore';

import { NewZScore } from '.';

// UsageTransform is a list of z-score parameters for usage fields
export class UsageTransform {

	// ZScore parameters for incoming packets (to the device) 
	public packetsIn: ZScore;

	// ZScore parameters for outgoing packets (from the device) 
	public packetsOut: ZScore;

	// ZScore parameters for total number of incoming bytes (to the device) 
	public bytesIn: ZScore;

	// ZScore parameters for total number of outgoing bytes (from the device) 
	public bytesOut: ZScore;

	// ZScore parameters for number of destination endpoints 
	public endpointsCount: ZScore;

	// ZScore parameters for number of destination ports 
	public portsCount: ZScore;

    constructor(packetsIn?: ZScore, packetsOut?: ZScore, bytesIn?: ZScore, bytesOut?: ZScore, endpointsCount?: ZScore, portsCount?: ZScore) { 
        if (packetsIn !== undefined) { this.packetsIn = packetsIn; }
        if (packetsOut !== undefined) { this.packetsOut = packetsOut; }
        if (bytesIn !== undefined) { this.bytesIn = bytesIn; }
        if (bytesOut !== undefined) { this.bytesOut = bytesOut; }
        if (endpointsCount !== undefined) { this.endpointsCount = endpointsCount; }
        if (portsCount !== undefined) { this.portsCount = portsCount; }
    }

}

// New empty instance
export function NewUsageTransform() : UsageTransform {
	let result : UsageTransform = new UsageTransform();
	result.packetsIn = NewZScore();
	result.packetsOut = NewZScore();
	result.bytesIn = NewZScore();
	result.bytesOut = NewZScore();
	result.endpointsCount = NewZScore();
	result.portsCount = NewZScore();
	return result;
}


