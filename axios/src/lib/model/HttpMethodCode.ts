
import { Tuple } from '.';


// HttpMethodCode represents the list of HTTP methods: GET | POST | PUT | PATCH | DELETE
export enum HttpMethodCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // GET [1] 
    GET = 1,

    // POST [2] 
    POST = 2,

    // PUT [3] 
    PUT = 3,

    // PATCH [4] 
    PATCH = 4,

    // DELETE [5] 
    DELETE = 5,

}

// Return list of HttpMethodCode values and their display names
export function GetHttpMethodCodes() : Tuple<HttpMethodCode, string>[] {
	let result : Tuple<HttpMethodCode, string>[] = [];
    
	result.push(new Tuple<HttpMethodCode, string>(HttpMethodCode.GET, 'HttpMethodCode.GET'))
	result.push(new Tuple<HttpMethodCode, string>(HttpMethodCode.POST, 'HttpMethodCode.POST'))
	result.push(new Tuple<HttpMethodCode, string>(HttpMethodCode.PUT, 'HttpMethodCode.PUT'))
	result.push(new Tuple<HttpMethodCode, string>(HttpMethodCode.PATCH, 'HttpMethodCode.PATCH'))
	result.push(new Tuple<HttpMethodCode, string>(HttpMethodCode.DELETE, 'HttpMethodCode.DELETE'))
	
    return result;
}

// Return map of HttpMethodCode values and their display names
export function MapHttpMethodCodes() : Map<HttpMethodCode, string> {
    let result = new Map<HttpMethodCode, string>();
    result.set(HttpMethodCode.UNDEFINED, 'Undefined');
	result.set(HttpMethodCode.GET, 'Get');
	result.set(HttpMethodCode.POST, 'Post');
	result.set(HttpMethodCode.PUT, 'Put');
	result.set(HttpMethodCode.PATCH, 'Patch');
	result.set(HttpMethodCode.DELETE, 'Delete');
	
    return result;
}
