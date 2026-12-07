
import { Tuple } from '.';


// TrafficDirectionCode represents direction of network flow: INBOUND | OUTBOUND
export enum TrafficDirectionCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Denotes inbound network traffic [1] 
    INBOUND = 1,

    // Denotes outbound network traffic [2] 
    OUTBOUND = 2,

    // Denotes bidirectional network traffic [3] 
    INOUT = 3,

}

// Return list of TrafficDirectionCode values and their display names
export function GetTrafficDirectionCodes() : Tuple<TrafficDirectionCode, string>[] {
	let result : Tuple<TrafficDirectionCode, string>[] = [];
    
	result.push(new Tuple<TrafficDirectionCode, string>(TrafficDirectionCode.INBOUND, 'TrafficDirectionCode.INBOUND'))
	result.push(new Tuple<TrafficDirectionCode, string>(TrafficDirectionCode.OUTBOUND, 'TrafficDirectionCode.OUTBOUND'))
	result.push(new Tuple<TrafficDirectionCode, string>(TrafficDirectionCode.INOUT, 'TrafficDirectionCode.INOUT'))
	
    return result;
}

// Return map of TrafficDirectionCode values and their display names
export function MapTrafficDirectionCodes() : Map<TrafficDirectionCode, string> {
    let result = new Map<TrafficDirectionCode, string>();
    result.set(TrafficDirectionCode.UNDEFINED, 'Undefined');
	result.set(TrafficDirectionCode.INBOUND, 'Inbound');
	result.set(TrafficDirectionCode.OUTBOUND, 'Outbound');
	result.set(TrafficDirectionCode.INOUT, 'Inout');
	
    return result;
}
