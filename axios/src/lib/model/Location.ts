

// Location model represents WGS-84 coordinates
export class Location {

	// 
	public lon: number;

	// 
	public lat: number;

    constructor(lon?: number, lat?: number) { 
        if (lon !== undefined) { this.lon = lon; }
        if (lat !== undefined) { this.lat = lat; }
    }

}

// New empty instance
export function NewLocation() : Location {
	let result : Location = new Location();
	result.lon = 0;
	result.lat = 0;
	return result;
}


