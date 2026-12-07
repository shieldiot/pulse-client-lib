

// EntitiesRequest message is returned for any action returning multiple entities
export class EntitiesRequest<T> {

	// List of objects in the current result set 
	public list: T[];

    constructor(list?: T[]) { 
        if (list !== undefined) { this.list = list; }
    }

}

// New empty instance



