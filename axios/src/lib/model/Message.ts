
import { BaseMessage } from './BaseMessage';

// Message is a generic message structure that embeds BaseMessage and adds a typed payload.
// Type Parameters:
// T: The type of the payload.
export class Message<T> extends BaseMessage {

	// The typed data payload of the message. 
	public payload: T;

}

// New empty instance



