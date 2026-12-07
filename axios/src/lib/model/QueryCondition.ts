

// QueryCondition is a single rule-builder condition produced by the AI query parser
export class QueryCondition {

	// Field name (e.g. "ip", "port", "application", "role", "usage")
	public field: string;

	// Operator (e.g. "is", "is_one_of", "greater", "between", "contains")
	public op: string;

	// One or more values for the operator
	public values: string[];

	// Optional unit for usage fields ("b" | "kb" | "mb" | "gb"); empty when not applicable
	public unit: string;

    constructor(field?: string, op?: string, values?: string[], unit?: string) {
        if (field !== undefined) { this.field = field; }
        if (op !== undefined) { this.op = op; }
        if (values !== undefined) { this.values = values; }
        if (unit !== undefined) { this.unit = unit; }
    }

}

// New empty instance
export function NewQueryCondition() : QueryCondition {
	let result : QueryCondition = new QueryCondition();
	result.field = '';
	result.op = '';
	result.values = [];
	result.unit = '';
	return result;
}

