

export class IdsList {

	// IDS rule code name 
	public codeName: string;

	// 
	public description: string;

	// list of operand string values 
	public values: string[];

    constructor(codeName?: string, description?: string, values?: string[]) { 
        if (codeName !== undefined) { this.codeName = codeName; }
        if (description !== undefined) { this.description = description; }
        if (values !== undefined) { this.values = values; }
    }

}

// New empty instance
export function NewIdsList() : IdsList {
	let result : IdsList = new IdsList();
	result.codeName = '';
	result.description = '';
	result.values = [];
	return result;
}


