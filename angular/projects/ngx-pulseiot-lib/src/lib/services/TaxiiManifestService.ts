
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';


// TaxiiManifestEndPoint serves the TAXII 2.1 Get Manifest resource — a 
// lightweight metadata view (id, date_added, version, media_type) of the 
// indicators visible to the caller, used by clients for diffing without 
// downloading object bodies. 
@Injectable({
  providedIn: 'root'
})
export class TaxiiManifestService {

  // URL to web api
  private baseUrl = '/taxii2/default/collections/:id/manifest';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * list returns the TAXII 2.1 manifest envelope for the indicators in this
   * collection that match the given `added_after`, `limit`, `next`, and
   * `match[*]` filters.
   */
  list(id?: string, added_after?: string, limit?: number, next?: string) {
    const params = [];
    if (added_after != null) { params.push(`added_after=${added_after}`); }
    if (limit != null) { params.push(`limit=${limit}`); }
    if (next != null) { params.push(`next=${next}`); }

		return this.rest.get<object>(`${this.baseUrl}`, ...params);
  }

}
