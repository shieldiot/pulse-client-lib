
import { Tuple } from '.';


// WSOpCode represents WebSocket message operation codes
export enum WSOpCode {

    // Ping message for keep-alive [0] 
    PING = 0,

    // Notification message sent from server to client [10] 
    NOTIFICATION_MESSAGE = 10,

    // Notification acknowledgement sent from client to server [11] 
    NOTIFICATION_MESSAGE_ACK = 11,

    // Suspicious IP analysis completed successfully [20] 
    SUSPICIOUS_IP_ANALYSIS_READY = 20,

    // Suspicious IP analysis failed [21] 
    SUSPICIOUS_IP_ANALYSIS_ERROR = 21,

}

// Return list of WSOpCode values and their display names
export function GetWSOpCodes() : Tuple<WSOpCode, string>[] {
	let result : Tuple<WSOpCode, string>[] = [];
    result.push(new Tuple<WSOpCode, string>(WSOpCode.PING, 'WSOpCode.PING'))
	result.push(new Tuple<WSOpCode, string>(WSOpCode.NOTIFICATION_MESSAGE, 'WSOpCode.NOTIFICATION_MESSAGE'))
	result.push(new Tuple<WSOpCode, string>(WSOpCode.NOTIFICATION_MESSAGE_ACK, 'WSOpCode.NOTIFICATION_MESSAGE_ACK'))
	result.push(new Tuple<WSOpCode, string>(WSOpCode.SUSPICIOUS_IP_ANALYSIS_READY, 'WSOpCode.SUSPICIOUS_IP_ANALYSIS_READY'))
	result.push(new Tuple<WSOpCode, string>(WSOpCode.SUSPICIOUS_IP_ANALYSIS_ERROR, 'WSOpCode.SUSPICIOUS_IP_ANALYSIS_ERROR'))
	
    return result;
}

// Return map of WSOpCode values and their display names
export function MapWSOpCodes() : Map<WSOpCode, string> {
    let result = new Map<WSOpCode, string>();
    result.set(WSOpCode.PING, 'Ping');
	result.set(WSOpCode.NOTIFICATION_MESSAGE, 'Notification Message');
	result.set(WSOpCode.NOTIFICATION_MESSAGE_ACK, 'Notification Message Ack');
	result.set(WSOpCode.SUSPICIOUS_IP_ANALYSIS_READY, 'Suspicious Ip Analysis Ready');
	result.set(WSOpCode.SUSPICIOUS_IP_ANALYSIS_ERROR, 'Suspicious Ip Analysis Error');
	
    return result;
}
