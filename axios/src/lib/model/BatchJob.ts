
import { BaseEntity } from './BaseEntity';

// BatchJob represents a batch processing job that groups multiple prompts
export class BatchJob extends BaseEntity {

	// Anthropic's batch ID (msgbatch_xxx) 
	public anthropicId: string;

	// pending, submitted, processing, completed, failed 
	public status: string;

	// Pub/Sub topic for result delivery 
	public pubsubTopic: string;

	// Completion timestamp 
	public completedAt: number;

	// Current retry attempt 
	public retryCount: number;

	// Maximum retry attempts 
	public maxRetries: number;

	// Client-provided metadata 
	public metadata: Record<string,any>;

	// Error message if failed 
	public error: string;

}

// New empty instance
export function NewBatchJob() : BatchJob {
	let result : BatchJob = new BatchJob();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.anthropicId = '';
	result.status = '';
	result.pubsubTopic = '';
	result.completedAt = 0;
	result.retryCount = 0;
	result.maxRetries = 0;
	result.error = '';
	return result;
}


