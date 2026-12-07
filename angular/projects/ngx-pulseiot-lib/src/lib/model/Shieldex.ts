
import { BaseEntity } from './BaseEntity';

// Shieldex is a security score per account level calculated periodically
export class Shieldex extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// Total number of events per account per stream 
	public eventCount: number;

	// Shield index score (1-100) 
	public score: number;

}

// New empty instance
export function NewShieldex() : Shieldex {
	let result : Shieldex = new Shieldex();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.eventCount = 0;
	result.score = 0;
	return result;
}


