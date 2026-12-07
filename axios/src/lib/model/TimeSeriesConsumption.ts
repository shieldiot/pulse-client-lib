
import { TimeFrame } from './TimeFrame';
import { TimeDataPoint } from './TimeDataPoint';
import { ConsumptionDataPoint } from './ConsumptionDataPoint';

import { NewTimeFrame } from '.';

// TimeSeriesConsumption model represents a set of data consumption points over time
export class TimeSeriesConsumption {

	// Name of the time series 
	public name: string;

	// Range of the series (from ... to) 
	public range: TimeFrame;

	// Series data points 
	public values: TimeDataPoint<ConsumptionDataPoint>[];

    constructor(name?: string, range?: TimeFrame, values?: TimeDataPoint<ConsumptionDataPoint>[]) { 
        if (name !== undefined) { this.name = name; }
        if (range !== undefined) { this.range = range; }
        if (values !== undefined) { this.values = values; }
    }

}

// New empty instance
export function NewTimeSeriesConsumption() : TimeSeriesConsumption {
	let result : TimeSeriesConsumption = new TimeSeriesConsumption();
	result.name = '';
	result.range = NewTimeFrame();
	result.values = [];
	return result;
}


