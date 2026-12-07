

// MitreAttackCategory references a MITRE ATT&CK technique or category.
export class MitreAttackCategory {

	// Technique or sub-technique ID (e.g., "T1110.001") 
	public id: string;

	// Technique name (e.g., "Password Guessing") 
	public name: string;

	// URL to MITRE ATT&CK technique page 
	public sourceLink: string;

    constructor(id?: string, name?: string, sourceLink?: string) { 
        if (id !== undefined) { this.id = id; }
        if (name !== undefined) { this.name = name; }
        if (sourceLink !== undefined) { this.sourceLink = sourceLink; }
    }

}

// New empty instance
export function NewMitreAttackCategory() : MitreAttackCategory {
	let result : MitreAttackCategory = new MitreAttackCategory();
	result.id = '';
	result.name = '';
	result.sourceLink = '';
	return result;
}


