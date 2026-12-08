
import { PublicConnection } from './PublicConnection';

// PublicDestination is a DNS name (or, without DNS attribution, a bare IP) of a service.
// An empty DnsName is sent as JSON null: the UI distinguishes "no DNS name" (null) from a name.
export class PublicDestination {

	// Destination key: the DNS name, or the IP when there is no DNS name 
	public key: string;

	// DNS name; empty is serialized as null 
	public dns_name: string | null;

	// True when the DNS name looks truncated by the capture 
	public dns_truncated: boolean;

	// CNAME target the name resolved through, when observed 
	public cname_chain: string;

	// Protocol/port connections to this destination 
	public connections: PublicConnection[];

    constructor(key?: string, dns_name?: string | null, dns_truncated?: boolean, cname_chain?: string, connections?: PublicConnection[]) { 
        if (key !== undefined) { this.key = key; }
        if (dns_name !== undefined) { this.dns_name = dns_name; }
        if (dns_truncated !== undefined) { this.dns_truncated = dns_truncated; }
        if (cname_chain !== undefined) { this.cname_chain = cname_chain; }
        if (connections !== undefined) { this.connections = connections; }
    }

}

// New empty instance
export function NewPublicDestination() : PublicDestination {
	let result : PublicDestination = new PublicDestination();
	result.key = '';
	result.dns_name = null;
	result.dns_truncated = false;
	result.cname_chain = '';
	result.connections = [];
	return result;
}


