
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';


// TaxiiApiRootEndPoint serves the TAXII 2.1 API Root information resource. 
// Unauthenticated — clients fetch this to discover the supported versions 
// before sending an authenticated request to a collection. 
@Injectable({
  providedIn: 'root'
})
export class TaxiiApiRootService {

  // URL to web api
  private baseUrl = '/taxii2/default';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * apiRoot returns the TAXII 2.1 API Root information resource.
   */
  apiRoot() {
    return this.rest.get<object>(`${this.baseUrl}`);
  }

}
