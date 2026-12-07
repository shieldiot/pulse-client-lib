

// ConsumptionDataPoint represent data consumption (traffic) data point
export class ConsumptionDataPoint {

	// Incoming traffic in Kb 
	public dataIn: number;

	// Outgoing traffic in Kb 
	public dataOut: number;

	// Total traffic in Kb 
	public total: number;

    constructor(dataIn?: number, dataOut?: number, total?: number) { 
        if (dataIn !== undefined) { this.dataIn = dataIn; }
        if (dataOut !== undefined) { this.dataOut = dataOut; }
        if (total !== undefined) { this.total = total; }
    }

}

// New empty instance
export function NewConsumptionDataPoint() : ConsumptionDataPoint {
	let result : ConsumptionDataPoint = new ConsumptionDataPoint();
	result.dataIn = 0;
	result.dataOut = 0;
	result.total = 0;
	return result;
}


