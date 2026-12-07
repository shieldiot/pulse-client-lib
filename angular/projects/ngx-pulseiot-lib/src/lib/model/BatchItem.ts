
import {  } from './';
import { BaseEntity } from './BaseEntity';

// BatchItem represents an individual prompt within a batch job
export class BatchItem extends BaseEntity {

	// Reference to parent batch job 
	public batchJobId: string;

	// Client's reference ID 
	public customId: string;

	// The prompt text 
	public prompt: string;

	// Scope parameters 
	public scope: Record<string,any>;

	// pending, in_progress, succeeded, failed, expired 
	public status: string;

	// Final LLM response 
	public result: Record<string,any>;

	// Error message if failed 
	public error: string;

	// Message history for multi-round 
	public conversation: [];

	// Current round number (max 16) 
	public iteration: number;

	// Current retry attempt 
	public retryCount: number;

	// When item was received 
	public queuedAt: number;

}

// New empty instance
export function NewBatchItem() : BatchItem {
	let result : BatchItem = new BatchItem();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.batchJobId = '';
	result.customId = '';
	result.prompt = '';
	result.status = '';
	result.error = '';
	result.conversation = [];
	result.iteration = 0;
	result.retryCount = 0;
	result.queuedAt = 0;
	return result;
}


