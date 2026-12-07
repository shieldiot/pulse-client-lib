
import { Tuple } from '.';


// EventStatusCode represents the list of event types: UNDEFINED | NEW | OPEN | CLOSED_TRUE | CLOSED_FALSE
export enum EventStatusCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // New event [1] 
    NEW = 1,

    // Open event, handled by the operator [2] 
    OPEN = 2,

    // Closed event (tagged as True event) [3] 
    CLOSED_TRUE = 3,

    // Closed event (tagged as False event) [4] 
    CLOSED_FALSE = 4,

}

// Return list of EventStatusCode values and their display names
export function GetEventStatusCodes() : Tuple<EventStatusCode, string>[] {
	let result : Tuple<EventStatusCode, string>[] = [];
    
	result.push(new Tuple<EventStatusCode, string>(EventStatusCode.NEW, 'EventStatusCode.NEW'))
	result.push(new Tuple<EventStatusCode, string>(EventStatusCode.OPEN, 'EventStatusCode.OPEN'))
	result.push(new Tuple<EventStatusCode, string>(EventStatusCode.CLOSED_TRUE, 'EventStatusCode.CLOSED_TRUE'))
	result.push(new Tuple<EventStatusCode, string>(EventStatusCode.CLOSED_FALSE, 'EventStatusCode.CLOSED_FALSE'))
	
    return result;
}

// Return map of EventStatusCode values and their display names
export function MapEventStatusCodes() : Map<EventStatusCode, string> {
    let result = new Map<EventStatusCode, string>();
    result.set(EventStatusCode.UNDEFINED, 'Undefined');
	result.set(EventStatusCode.NEW, 'New');
	result.set(EventStatusCode.OPEN, 'Open');
	result.set(EventStatusCode.CLOSED_TRUE, 'Closed True');
	result.set(EventStatusCode.CLOSED_FALSE, 'Closed False');
	
    return result;
}
