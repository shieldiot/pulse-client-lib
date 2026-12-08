

// PublicIpInfo is the per target IP information.
export class PublicIpInfo {

	// ISO-2 country code 
	public country: string;

    constructor(country?: string) { 
        if (country !== undefined) { this.country = country; }
    }

}

// New empty instance
export function NewPublicIpInfo() : PublicIpInfo {
	let result : PublicIpInfo = new PublicIpInfo();
	result.country = '';
	return result;
}


