

// ColumnDef model represents table column definition
export class ColumnDef {

	// Column field icon 
	public icon: string;

	// Column field name 
	public name: string;

	// Column field type 
	public type: string;

	// Display format hint 
	public format: string;

	// Sort order 0: no sort, 1: sort asc, -1 sort desc 
	public sort: number;

	// Filter operand 
	public filterOp: number;

	// Filter by value 
	public filter: any;

    constructor(icon?: string, name?: string, type?: string, format?: string, sort?: number, filterOp?: number, filter?: any) { 
        if (icon !== undefined) { this.icon = icon; }
        if (name !== undefined) { this.name = name; }
        if (type !== undefined) { this.type = type; }
        if (format !== undefined) { this.format = format; }
        if (sort !== undefined) { this.sort = sort; }
        if (filterOp !== undefined) { this.filterOp = filterOp; }
        if (filter !== undefined) { this.filter = filter; }
    }

}

// New empty instance
export function NewColumnDef() : ColumnDef {
	let result : ColumnDef = new ColumnDef();
	result.icon = '';
	result.name = '';
	result.type = '';
	result.format = '';
	result.sort = 0;
	result.filterOp = 0;
	result.filter = {};
	return result;
}


