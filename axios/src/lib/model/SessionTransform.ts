
import { ZScore } from './ZScore';

import { NewZScore } from '.';

// SessionTransform is a list of z-score parameters for session fields
export class SessionTransform {

	// ZScore parameters for incoming packets (to the device) 
	public packetsIn: ZScore;

	// ZScore parameters for outgoing packets (from the device) 
	public packetsOut: ZScore;

	// ZScore parameters for total number of incoming bytes (to the device) 
	public bytesIn: ZScore;

	// ZScore parameters for total number of outgoing bytes (from the device) 
	public bytesOut: ZScore;

    constructor(packetsIn?: ZScore, packetsOut?: ZScore, bytesIn?: ZScore, bytesOut?: ZScore) { 
        if (packetsIn !== undefined) { this.packetsIn = packetsIn; }
        if (packetsOut !== undefined) { this.packetsOut = packetsOut; }
        if (bytesIn !== undefined) { this.bytesIn = bytesIn; }
        if (bytesOut !== undefined) { this.bytesOut = bytesOut; }
    }

}

// New empty instance
export function NewSessionTransform() : SessionTransform {
	let result : SessionTransform = new SessionTransform();
	result.packetsIn = NewZScore();
	result.packetsOut = NewZScore();
	result.bytesIn = NewZScore();
	result.bytesOut = NewZScore();
	return result;
}


