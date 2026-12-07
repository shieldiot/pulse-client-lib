
import { Tuple } from '.';


// DataSourceCode represents data source: EVENT | USAGE | SESSION ...
export enum DataSourceCode {

    // Undefined [0] 
    UNDEFINED = 0,

    // Data source based on Events [1] 
    EVENT = 1,

    // Data source based on usage records [2] 
    USAGE = 2,

    // Data source based on Session records [3] 
    SESSION = 3,

    // Data source based on Flow records [4] 
    FLOW = 4,

}

// Return list of DataSourceCode values and their display names
export function GetDataSourceCodes() : Tuple<DataSourceCode, string>[] {
	let result : Tuple<DataSourceCode, string>[] = [];
    
	result.push(new Tuple<DataSourceCode, string>(DataSourceCode.EVENT, 'DataSourceCode.EVENT'))
	result.push(new Tuple<DataSourceCode, string>(DataSourceCode.USAGE, 'DataSourceCode.USAGE'))
	result.push(new Tuple<DataSourceCode, string>(DataSourceCode.SESSION, 'DataSourceCode.SESSION'))
	result.push(new Tuple<DataSourceCode, string>(DataSourceCode.FLOW, 'DataSourceCode.FLOW'))
	
    return result;
}

// Return map of DataSourceCode values and their display names
export function MapDataSourceCodes() : Map<DataSourceCode, string> {
    let result = new Map<DataSourceCode, string>();
    result.set(DataSourceCode.UNDEFINED, 'Undefined');
	result.set(DataSourceCode.EVENT, 'Event');
	result.set(DataSourceCode.USAGE, 'Usage');
	result.set(DataSourceCode.SESSION, 'Session');
	result.set(DataSourceCode.FLOW, 'Flow');
	
    return result;
}
