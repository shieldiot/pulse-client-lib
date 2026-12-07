

// ZScore parameters
export class ZScore {

	// Mean value 
	public mean: number;

	// Standard Deviation 
	public sd: number;

    constructor(mean?: number, sd?: number) { 
        if (mean !== undefined) { this.mean = mean; }
        if (sd !== undefined) { this.sd = sd; }
    }

}

// New empty instance
export function NewZScore() : ZScore {
	let result : ZScore = new ZScore();
	result.mean = 0;
	result.sd = 0;
	return result;
}


