

// BaseMessage provides a basic implementation of the IMessage interface.
// It can be embedded in other message structs to provide default behavior for the common message attributes.
export class BaseMessage {

	// The topic (channel or queue) of the message. 
	public topic: string;

	// An operational code for the message. 
	public opCode: number;

	// The version of the message. 
	public version: string;

	// The final recipient of the message. 
	public addressee: string;

	// A session ID for tracking related messages. 
	public sessionId: string;

    constructor(topic?: string, opCode?: number, version?: string, addressee?: string, sessionId?: string) { 
        if (topic !== undefined) { this.topic = topic; }
        if (opCode !== undefined) { this.opCode = opCode; }
        if (version !== undefined) { this.version = version; }
        if (addressee !== undefined) { this.addressee = addressee; }
        if (sessionId !== undefined) { this.sessionId = sessionId; }
    }

}

// New empty instance
export function NewBaseMessage() : BaseMessage {
	let result : BaseMessage = new BaseMessage();
	result.topic = '';
	result.opCode = 0;
	result.version = '';
	result.addressee = '';
	result.sessionId = '';
	return result;
}


