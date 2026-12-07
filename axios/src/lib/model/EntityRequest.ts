

// EntityRequest message is returned for any create/update action on entity
export class EntityRequest<T> {

	// The entity 
	public entity: T;

    constructor(entity?: T) { 
        if (entity !== undefined) { this.entity = entity; }
    }

}

// New empty instance



