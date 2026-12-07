

// Thresholds is a list of stream configuration thresholds
export class Thresholds {

	// Total time (in minutes) from the last device activity to change the device status to INACTIVE 
	public inactiveDeviceWindowMin: number;

    constructor(inactiveDeviceWindowMin?: number) { 
        if (inactiveDeviceWindowMin !== undefined) { this.inactiveDeviceWindowMin = inactiveDeviceWindowMin; }
    }

}

// New empty instance
export function NewThresholds() : Thresholds {
	let result : Thresholds = new Thresholds();
	result.inactiveDeviceWindowMin = 0;
	return result;
}


