

// BaseEntity is a base structure for any concrete Entity.
// It provides common fields like Id, CreatedOn, and UpdatedOn that are standard across most entities.
// Embed this struct in your domain entities to inherit these standard fields and basic behavior.
export class BaseEntity {

	// Id is the unique object identifier 
	public id: string;

	// CreatedOn is the timestamp when the object was created [Epoch milliseconds Timestamp] 
	public createdOn: number;

	// UpdatedOn is the timestamp when the object was last updated [Epoch milliseconds Timestamp] 
	public updatedOn: number;

    constructor(id?: string, createdOn?: number, updatedOn?: number) { 
        if (id !== undefined) { this.id = id; }
        if (createdOn !== undefined) { this.createdOn = createdOn; }
        if (updatedOn !== undefined) { this.updatedOn = updatedOn; }
    }

}

// New empty instance
export function NewBaseEntity() : BaseEntity {
	let result : BaseEntity = new BaseEntity();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	return result;
}


