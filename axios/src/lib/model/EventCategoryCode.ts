
import { Tuple } from '.';


// EventCategoryCode represents the list of event categories: UNDEFINED | SECURITY | OPERATIONS
export enum EventCategoryCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Cyber-Security event [1] 
    SECURITY = 1,

    // Operational event [2] 
    OPERATIONS = 2,

}

// Return list of EventCategoryCode values and their display names
export function GetEventCategoryCodes() : Tuple<EventCategoryCode, string>[] {
	let result : Tuple<EventCategoryCode, string>[] = [];
    
	result.push(new Tuple<EventCategoryCode, string>(EventCategoryCode.SECURITY, 'EventCategoryCode.SECURITY'))
	result.push(new Tuple<EventCategoryCode, string>(EventCategoryCode.OPERATIONS, 'EventCategoryCode.OPERATIONS'))
	
    return result;
}

// Return map of EventCategoryCode values and their display names
export function MapEventCategoryCodes() : Map<EventCategoryCode, string> {
    let result = new Map<EventCategoryCode, string>();
    result.set(EventCategoryCode.UNDEFINED, 'Undefined');
	result.set(EventCategoryCode.SECURITY, 'Security');
	result.set(EventCategoryCode.OPERATIONS, 'Operations');
	
    return result;
}
