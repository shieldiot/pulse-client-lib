
import { Node } from './Node';
import { Link } from './Link';

// NetworkMap is a data structure representing a set of nodes and vertex representing a network
export class NetworkMap {

	// List of nodes 
	public nodes: Node[];

	// List of links 
	public links: Link[];

    constructor(nodes?: Node[], links?: Link[]) { 
        if (nodes !== undefined) { this.nodes = nodes; }
        if (links !== undefined) { this.links = links; }
    }

}

// New empty instance
export function NewNetworkMap() : NetworkMap {
	let result : NetworkMap = new NetworkMap();
	result.nodes = [];
	result.links = [];
	return result;
}


