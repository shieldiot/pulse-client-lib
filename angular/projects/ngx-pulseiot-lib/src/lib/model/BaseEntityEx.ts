

// BaseEntityEx is an extended base Entity with custom attributes.
// It includes all fields from BaseEntity and adds support for a status Flag and a generic properties map (Props).
// This is useful for entities that need soft-delete capabilities (via Flag) or extensible fields (via Props).
export class BaseEntityEx {

	// Id is the unique object identifier 
	public id: string;

	// CreatedOn is the timestamp when the object was created [Epoch milliseconds Timestamp] 
	public createdOn: number;

	// UpdatedOn is the timestamp when the object was last updated [Epoch milliseconds Timestamp] 
	public updatedOn: number;

	// Flag represents the entity status (e.g. -1 = deleted, 0 = active) 
	public flag: number;

	// Props is a map of custom properties for extensibility 
	public props: Record<string,any>;

    constructor(id?: string, createdOn?: number, updatedOn?: number, flag?: number, props?: Record<string,any>) { 
        if (id !== undefined) { this.id = id; }
        if (createdOn !== undefined) { this.createdOn = createdOn; }
        if (updatedOn !== undefined) { this.updatedOn = updatedOn; }
        if (flag !== undefined) { this.flag = flag; }
        if (props !== undefined) { this.props = props; }
    }


}

// New empty instance
export function NewBaseEntityEx() : BaseEntityEx {
	let result : BaseEntityEx = new BaseEntityEx();
	result.id = '';
	result.createdOn = 0;
	result.updatedOn = 0;
	result.flag = 0;
	return result;
}


