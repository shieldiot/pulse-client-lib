
import { BaseEntity } from './BaseEntity';

// LlmPrompt entity is a structure representing insight LLM prompt
export class LlmPrompt extends BaseEntity {

	// Stream id 
	public streamId: string;

	// 
	public prompt: string;

}

// New empty instance
export function NewLlmPrompt() : LlmPrompt {
	let result : LlmPrompt = new LlmPrompt();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.streamId = '';
	result.prompt = '';
	return result;
}


