
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';


// TaxiiCollectionsEndPoint serves the TAXII 2.1 Collections + Get Collection 
// resources. Authenticated — each request must carry a bearer token resolving 
// to a collection owned by the caller. 
@Injectable({
  providedIn: 'root'
})
export class TaxiiCollectionsService {

  // URL to web api
  private baseUrl = '/taxii2/default/collections';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * list returns all collections visible to the authenticated caller (one in v1).
   */
  list() {
    return this.rest.get<object>(`${this.baseUrl}`);
  }

  /**
   * get returns the metadata for a single collection identified by id.
   */
  get(id?: string) {
    return this.rest.get<object>(`${this.baseUrl}/${id}`);
  }

}
