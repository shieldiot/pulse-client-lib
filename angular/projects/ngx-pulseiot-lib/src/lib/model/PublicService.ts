
import { PublicDestination } from './PublicDestination';

// PublicService is one service (a classification rule's service, or one of the two unclassified buckets
// "__unclassified_no_rule__" / "__unclassified_no_dns__") and the destinations it was reached on.
export class PublicService {

	// Service id (rule service id, or the unclassified bucket id) 
	public svc_id: string;

	// Service display name ("Unclassified" for both unclassified buckets) 
	public svc_name: string;

	// True when a classification rule matched 
	public classified: boolean;

	// Unclassified only: "no_matching_rule" | "no_dns_attribution" 
	public unclassified_reason: string;

	// DNS destinations (or bare IPs when no DNS name) 
	public destinations: PublicDestination[];

    constructor(svc_id?: string, svc_name?: string, classified?: boolean, unclassified_reason?: string, destinations?: PublicDestination[]) { 
        if (svc_id !== undefined) { this.svc_id = svc_id; }
        if (svc_name !== undefined) { this.svc_name = svc_name; }
        if (classified !== undefined) { this.classified = classified; }
        if (unclassified_reason !== undefined) { this.unclassified_reason = unclassified_reason; }
        if (destinations !== undefined) { this.destinations = destinations; }
    }

}

// New empty instance
export function NewPublicService() : PublicService {
	let result : PublicService = new PublicService();
	result.svc_id = '';
	result.svc_name = '';
	result.classified = false;
	result.unclassified_reason = '';
	result.destinations = [];
	return result;
}


