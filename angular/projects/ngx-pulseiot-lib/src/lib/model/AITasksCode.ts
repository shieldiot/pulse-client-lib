
import { Tuple } from '.';


// AITasksCode represents AI Tasks: USAGE_INFERENCE | USAGE_AD_TRAIN | USAGE_RULE_TRAIN ...
export enum AITasksCode {

    // USAGE_INFERENCE [0] 
    USAGE_INFERENCE = 0,

    // USAGE_AD_TRAIN [1] 
    USAGE_AD_TRAIN = 1,

    // USAGE_RULE_TRAIN [2] 
    USAGE_RULE_TRAIN = 2,

}

// Return list of AITasksCode values and their display names
export function GetAITasksCodes() : Tuple<AITasksCode, string>[] {
	let result : Tuple<AITasksCode, string>[] = [];
    result.push(new Tuple<AITasksCode, string>(AITasksCode.USAGE_INFERENCE, 'AITasksCode.USAGE_INFERENCE'))
	result.push(new Tuple<AITasksCode, string>(AITasksCode.USAGE_AD_TRAIN, 'AITasksCode.USAGE_AD_TRAIN'))
	result.push(new Tuple<AITasksCode, string>(AITasksCode.USAGE_RULE_TRAIN, 'AITasksCode.USAGE_RULE_TRAIN'))
	
    return result;
}

// Return map of AITasksCode values and their display names
export function MapAITasksCodes() : Map<AITasksCode, string> {
    let result = new Map<AITasksCode, string>();
    result.set(AITasksCode.USAGE_INFERENCE, 'Usage Inference');
	result.set(AITasksCode.USAGE_AD_TRAIN, 'Usage Ad Train');
	result.set(AITasksCode.USAGE_RULE_TRAIN, 'Usage Rule Train');
	
    return result;
}
