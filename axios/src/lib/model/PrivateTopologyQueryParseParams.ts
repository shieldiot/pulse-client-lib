

// PrivateTopologyQueryParseParams request body for the free-text AI query parser
export class PrivateTopologyQueryParseParams {

	// Free-text description to translate into Private Network filter conditions
	public text: string;

	// Optional UI locale (e.g. "en"); the parser is language-agnostic and returns canonical English values
	public locale: string;

    constructor(text?: string, locale?: string) {
        if (text !== undefined) { this.text = text; }
        if (locale !== undefined) { this.locale = locale; }
    }

}

// New empty instance
export function NewPrivateTopologyQueryParseParams() : PrivateTopologyQueryParseParams {
	let result : PrivateTopologyQueryParseParams = new PrivateTopologyQueryParseParams();
	result.text = '';
	result.locale = '';
	return result;
}

