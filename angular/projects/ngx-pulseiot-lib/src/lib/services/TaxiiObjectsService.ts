
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';


// TaxiiObjectsEndPoint serves the TAXII 2.1 Get Objects + Get Object resources. 
// This is the hot path that customer firewalls poll on their configured 
// interval (typically 1–15 min). 
@Injectable({
  providedIn: 'root'
})
export class TaxiiObjectsService {

  // URL to web api
  private baseUrl = '/taxii2/default/collections/:id/objects';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * list returns a TAXII 2.1 envelope of STIX indicators added or modified
   * after the given `added_after` timestamp, paginated via `limit` + `next`.
   */
  list(
      id?: string,
      added_after?: string,
      limit?: number,
      next?: string,
      matchType?: string,
      matchId?: string,
      matchSpecVersion?: string,
  ) {
    const params = [];
    if (added_after != null)    { params.push(`added_after=${added_after}`); }
    if (limit != null)          { params.push(`limit=${limit}`); }
    if (next != null)           { params.push(`next=${next}`); }
    if (matchType != null)        { params.push(`match[type]=${encodeURIComponent(matchType)}`); }
    if (matchId != null)          { params.push(`match[id]=${encodeURIComponent(matchId)}`); }
    if (matchSpecVersion != null) { params.push(`match[spec_version]=${encodeURIComponent(matchSpecVersion)}`); }

    return this.rest.get<object>(`${this.baseUrl}`, ...params);
  }


  /**
   * get returns a single STIX object by id.
   */
  get(id?: string, objectId?: string) {
    return this.rest.get<object>(`${this.baseUrl}/${objectId}`);
  }

}
