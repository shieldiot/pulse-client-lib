
import { AITasksCode } from './AITasksCode';
import { BaseEntity } from './BaseEntity';

// AICheckpoint represents checkpoints for AI jobs
export class AICheckpoint extends BaseEntity {

	// Account id 
	public accountId: string;

	// Stream id 
	public streamId: string;

	// name of the job 
	public jobName: string;

	// enum of which ai function to run. not enumerated in model since ai can change this quickly 
	public taskType: AITasksCode;

	// running jobid generated at the controlled. should be unique 
	public jobId: string;

	// topic through which jobs are sent out.  I.E. each worker type is subscribed to it's own JobPool 
	public jobPool: string;

	// Identity of the worker who processed the file. should help debug if several tasks failed on same worker 
	public processedBy: string;

	// time received at the worker 
	public receivedAt: number;

	// estimate by the controller of upper limit of how much time such a task should take. should be based on statistics about similar tasks 
	public jobTimeEstimate: number;

	// how much time task took 
	public jobTime: number;

	// time worker finished working on task.   to be used in the JobTimeEstimate statistics 
	public completedAt: number;

	// exit code of the task. 0 if successful 
	public errorCode: number;

	// General purpose description 
	public errorMessage: string;

	// AI job parameters 
	public parameters: Record<string,any>;

	// AI job parameters 
	public parameters2: Record<string,any>;

}

// New empty instance
export function NewAICheckpoint() : AICheckpoint {
	let result : AICheckpoint = new AICheckpoint();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.accountId = '';
	result.streamId = '';
	result.jobName = '';
	result.taskType = 0;
	result.jobId = '';
	result.jobPool = '';
	result.processedBy = '';
	result.receivedAt = 0;
	result.jobTimeEstimate = 0;
	result.jobTime = 0;
	result.completedAt = 0;
	result.errorCode = 0;
	result.errorMessage = '';
	return result;
}


