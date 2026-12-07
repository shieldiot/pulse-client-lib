
import { BaseMessage } from './BaseMessage';

// EntityMessage is a message structure for carrying generic entity data.
// It embeds BaseMessage and uses an `any` type for the payload.
export class EntityMessage extends BaseMessage {

	// The payload of the message, typically an entity. 
	public payload: any;

}

// New empty instance
export function NewEntityMessage() : EntityMessage {
	let result : EntityMessage = new EntityMessage();
	result.topic = '';
	result.opCode = 0;
	result.version = '';
	result.addressee = '';
	result.sessionId = '';
	result.payload = {};
	return result;
}


