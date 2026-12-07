

// JsonDoc is a Json document to store in Document object store (Postgres, ElasticSearch, Couchbase ...)
// It serves as a generic container for JSON data with a unique identifier.
export class JsonDoc {

	// Id is the unique identifier of the document 
	public id: string;

	// Data is the raw JSON string content 
	public data: string;

    constructor(id?: string, data?: string) { 
        if (id !== undefined) { this.id = id; }
        if (data !== undefined) { this.data = data; }
    }

}

// New empty instance
export function NewJsonDoc() : JsonDoc {
	let result : JsonDoc = new JsonDoc();
	result.id = '';
	result.data = '';
	return result;
}


