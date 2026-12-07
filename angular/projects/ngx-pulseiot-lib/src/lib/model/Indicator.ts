
import { ConditionDescription } from './ConditionDescription';

import { NewConditionDescription } from '.';

// Indicator model represents an event indicator which is a feature and feature value within a normal range
export class Indicator {

	// Feature name 
	public name: string;

	// Level of Significance 
	public significance: number;

	// Min normal value 
	public min: number;

	// Max normal value 
	public max: number;

	// Actual value of the feature 
	public actual: number;

	// Reflects Rule’s condition which triggered Event creation 
	public condition: ConditionDescription;

	// Reflects actual value of corresponding Flow record field which is result of Rule’s condition match 
	public actualVal: string;

    constructor(name?: string, significance?: number, min?: number, max?: number, actual?: number, condition?: ConditionDescription, actualVal?: string) { 
        if (name !== undefined) { this.name = name; }
        if (significance !== undefined) { this.significance = significance; }
        if (min !== undefined) { this.min = min; }
        if (max !== undefined) { this.max = max; }
        if (actual !== undefined) { this.actual = actual; }
        if (condition !== undefined) { this.condition = condition; }
        if (actualVal !== undefined) { this.actualVal = actualVal; }
    }

}

// New empty instance
export function NewIndicator() : Indicator {
	let result : Indicator = new Indicator();
	result.name = '';
	result.significance = 0;
	result.min = 0;
	result.max = 0;
	result.actual = 0;
	result.condition = NewConditionDescription();
	result.actualVal = '';
	return result;
}


