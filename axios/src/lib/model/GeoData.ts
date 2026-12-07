
import { Location } from './Location';

import { NewLocation } from '.';

// GeoData model represents Geographic data associated with IP
// This structure is based on the Elasticsearch GeoIP pipeline fetching data from MaxMind database
export class GeoData {

	// Country ISO code 
	public country_iso_code: string;

	// Country name 
	public country_name: string;

	// Region ISO code 
	public region_iso_code: string;

	// Region name 
	public region_name: string;

	// City name 
	public city_name: string;

	// Geo Location (WGS-84) 
	public location: Location;

	// Street name 
	public street: string;

	// Postal code 
	public postal: number;

    constructor(country_iso_code?: string, country_name?: string, region_iso_code?: string, region_name?: string, city_name?: string, location?: Location, street?: string, postal?: number) { 
        if (country_iso_code !== undefined) { this.country_iso_code = country_iso_code; }
        if (country_name !== undefined) { this.country_name = country_name; }
        if (region_iso_code !== undefined) { this.region_iso_code = region_iso_code; }
        if (region_name !== undefined) { this.region_name = region_name; }
        if (city_name !== undefined) { this.city_name = city_name; }
        if (location !== undefined) { this.location = location; }
        if (street !== undefined) { this.street = street; }
        if (postal !== undefined) { this.postal = postal; }
    }

}

// New empty instance
export function NewGeoData() : GeoData {
	let result : GeoData = new GeoData();
	result.country_iso_code = '';
	result.country_name = '';
	result.region_iso_code = '';
	result.region_name = '';
	result.city_name = '';
	result.location = NewLocation();
	result.street = '';
	result.postal = 0;
	return result;
}


