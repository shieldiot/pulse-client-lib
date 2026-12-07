
import { Tuple } from '.';


// IntegrationTriggerCode represents the trigger origin: EVENT | ACTION
export enum IntegrationTriggerCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // EVENT based integration [1] 
    EVENT = 1,

    // ACTION based integration [2] 
    ACTION = 2,

}

// Return list of IntegrationTriggerCode values and their display names
export function GetIntegrationTriggerCodes() : Tuple<IntegrationTriggerCode, string>[] {
	let result : Tuple<IntegrationTriggerCode, string>[] = [];
    
	result.push(new Tuple<IntegrationTriggerCode, string>(IntegrationTriggerCode.EVENT, 'IntegrationTriggerCode.EVENT'))
	result.push(new Tuple<IntegrationTriggerCode, string>(IntegrationTriggerCode.ACTION, 'IntegrationTriggerCode.ACTION'))
	
    return result;
}

// Return map of IntegrationTriggerCode values and their display names
export function MapIntegrationTriggerCodes() : Map<IntegrationTriggerCode, string> {
    let result = new Map<IntegrationTriggerCode, string>();
    result.set(IntegrationTriggerCode.UNDEFINED, 'Undefined');
	result.set(IntegrationTriggerCode.EVENT, 'Event');
	result.set(IntegrationTriggerCode.ACTION, 'Action');
	
    return result;
}
