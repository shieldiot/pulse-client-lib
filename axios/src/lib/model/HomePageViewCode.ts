
import { Tuple } from '.';


// HomePageViewCode represents the list of home page views: SYSTEM | DEVICES | MALICIOUS
export enum HomePageViewCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // System view [1] 
    SYSTEM = 1,

    // Devices View [2] 
    DEVICES = 2,

    // Malicious IP view [3] 
    MALICIOUS = 3,

}

// Return list of HomePageViewCode values and their display names
export function GetHomePageViewCodes() : Tuple<HomePageViewCode, string>[] {
	let result : Tuple<HomePageViewCode, string>[] = [];
    
	result.push(new Tuple<HomePageViewCode, string>(HomePageViewCode.SYSTEM, 'HomePageViewCode.SYSTEM'))
	result.push(new Tuple<HomePageViewCode, string>(HomePageViewCode.DEVICES, 'HomePageViewCode.DEVICES'))
	result.push(new Tuple<HomePageViewCode, string>(HomePageViewCode.MALICIOUS, 'HomePageViewCode.MALICIOUS'))
	
    return result;
}

// Return map of HomePageViewCode values and their display names
export function MapHomePageViewCodes() : Map<HomePageViewCode, string> {
    let result = new Map<HomePageViewCode, string>();
    result.set(HomePageViewCode.UNDEFINED, 'Undefined');
	result.set(HomePageViewCode.SYSTEM, 'System');
	result.set(HomePageViewCode.DEVICES, 'Devices');
	result.set(HomePageViewCode.MALICIOUS, 'Malicious');
	
    return result;
}
