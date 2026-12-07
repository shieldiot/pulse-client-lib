

// ConditionDescription represents a single condition within a user-defined rule (UDR).
// This structure is designed to capture all necessary elements of a logical expression
// that can later be translated into a SQL WHERE clause.
// It supports comparisons, ranges, sets, and typed values with optional units (e.g., "KB", "seconds").
export class ConditionDescription {

	// Field specifies the name of the field (column) being filtered, e.g., "src_ip", "dst_port", "bytes_to_srv". 
	public field: string;

	// Operator defines the comparison or logical operation to apply, such as "equals", "greater", "between", "is_one_of", etc. 
	public operator: string;

	// Values holds one or more values that the condition compares against. - For "equals" and similar operators, it contains one item. - For "between", it contains two values: min and max. - For "is_one_of", it contains a list of options. 
	public values: string[];

	// ValueType defines the type of the value(s), such as: - "string" for IPs or protocol names - "int" for numerical values like ports or byte counts - "duration" for time-based filters 
	public value_type: string;

	// Unit is an optional field that provides a size or time unit for the value(s), e.g., "kb", "mb", "seconds", "minutes". Relevant when ValueType is "int" or "duration" and the values require normalization. 
	public unit: string;

    constructor(field?: string, operator?: string, values?: string[], value_type?: string, unit?: string) { 
        if (field !== undefined) { this.field = field; }
        if (operator !== undefined) { this.operator = operator; }
        if (values !== undefined) { this.values = values; }
        if (value_type !== undefined) { this.value_type = value_type; }
        if (unit !== undefined) { this.unit = unit; }
    }

}

// New empty instance
export function NewConditionDescription() : ConditionDescription {
	let result : ConditionDescription = new ConditionDescription();
	result.field = '';
	result.operator = '';
	result.values = [];
	result.value_type = '';
	result.unit = '';
	return result;
}


