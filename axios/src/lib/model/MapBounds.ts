
import { Location } from './Location';

import { NewLocation } from '.';

// MapBounds model represents maps bounds using 2 points southwest and northeast
export class MapBounds {

	// Geo Location (WGS-84) 
	public southwest: Location;

	// Geo Location (WGS-84) 
	public northeast: Location;

    constructor(southwest?: Location, northeast?: Location) { 
        if (southwest !== undefined) { this.southwest = southwest; }
        if (northeast !== undefined) { this.northeast = northeast; }
    }

}

// New empty instance
export function NewMapBounds() : MapBounds {
	let result : MapBounds = new MapBounds();
	result.southwest = NewLocation();
	result.northeast = NewLocation();
	return result;
}


