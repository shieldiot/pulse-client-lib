
import { Tuple } from '.';


// ParserTaskCompletionStatus represents the parser task completion status: SUCCESS | FAILED | FAILED_WAS_ALREADY_COMPLETED | FAILED_ALREADY_INPROGRESS | FAILED_STREAM_DISABLED
export enum ParserTaskCompletionStatus {

    // Undefined [0] 
    SUCCESS = 0,

    // Failed [1] 
    FAILED = 1,

    // Failed, passed task was already completed [2] 
    FAILED_WAS_ALREADY_COMPLETED = 2,

    // Failed, passed task already in progress 
    FAILED_ALREADY_INPROGRESS = 3,

    // Failed, stream has been disabled since task published [4] 
    FAILED_STREAM_DISABLED = 4,

    // Failed, empty files list [5] 
    FAILED_EMPTY_FILES_LIST = 5,

}

// Return list of ParserTaskCompletionStatus values and their display names
export function GetParserTaskCompletionStatuss() : Tuple<ParserTaskCompletionStatus, string>[] {
	let result : Tuple<ParserTaskCompletionStatus, string>[] = [];
    result.push(new Tuple<ParserTaskCompletionStatus, string>(ParserTaskCompletionStatus.SUCCESS, 'ParserTaskCompletionStatus.SUCCESS'))
	result.push(new Tuple<ParserTaskCompletionStatus, string>(ParserTaskCompletionStatus.FAILED, 'ParserTaskCompletionStatus.FAILED'))
	result.push(new Tuple<ParserTaskCompletionStatus, string>(ParserTaskCompletionStatus.FAILED_WAS_ALREADY_COMPLETED, 'ParserTaskCompletionStatus.FAILED_WAS_ALREADY_COMPLETED'))
	result.push(new Tuple<ParserTaskCompletionStatus, string>(ParserTaskCompletionStatus.FAILED_ALREADY_INPROGRESS, 'ParserTaskCompletionStatus.FAILED_ALREADY_INPROGRESS'))
	result.push(new Tuple<ParserTaskCompletionStatus, string>(ParserTaskCompletionStatus.FAILED_STREAM_DISABLED, 'ParserTaskCompletionStatus.FAILED_STREAM_DISABLED'))
	result.push(new Tuple<ParserTaskCompletionStatus, string>(ParserTaskCompletionStatus.FAILED_EMPTY_FILES_LIST, 'ParserTaskCompletionStatus.FAILED_EMPTY_FILES_LIST'))
	
    return result;
}

// Return map of ParserTaskCompletionStatus values and their display names
export function MapParserTaskCompletionStatuss() : Map<ParserTaskCompletionStatus, string> {
    let result = new Map<ParserTaskCompletionStatus, string>();
    result.set(ParserTaskCompletionStatus.SUCCESS, 'Success');
	result.set(ParserTaskCompletionStatus.FAILED, 'Failed');
	result.set(ParserTaskCompletionStatus.FAILED_WAS_ALREADY_COMPLETED, 'Failed Was Already Completed');
	result.set(ParserTaskCompletionStatus.FAILED_ALREADY_INPROGRESS, 'Failed Already Inprogress');
	result.set(ParserTaskCompletionStatus.FAILED_STREAM_DISABLED, 'Failed Stream Disabled');
	result.set(ParserTaskCompletionStatus.FAILED_EMPTY_FILES_LIST, 'Failed Empty Files List');
	
    return result;
}
