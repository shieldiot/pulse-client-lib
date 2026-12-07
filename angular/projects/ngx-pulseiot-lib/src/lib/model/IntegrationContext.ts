

// IntegrationContext model represents union of several entities (user, device, event) to inject to integration template in order to resolve fields
export class IntegrationContext {

	// User Context 
	public user: Record<string,any>;

	// Device Context 
	public device: Record<string,any>;

	// Event context 
	public event: Record<string,any>;

    constructor(user?: Record<string,any>, device?: Record<string,any>, event?: Record<string,any>) { 
        if (user !== undefined) { this.user = user; }
        if (device !== undefined) { this.device = device; }
        if (event !== undefined) { this.event = event; }
    }

}

// New empty instance
export function NewIntegrationContext() : IntegrationContext {
	let result : IntegrationContext = new IntegrationContext();
	return result;
}


