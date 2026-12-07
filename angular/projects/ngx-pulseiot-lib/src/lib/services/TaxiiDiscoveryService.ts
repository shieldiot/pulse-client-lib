
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';


// TaxiiDiscoveryEndPoint serves the TAXII 2.1 Discovery resource. 
// Unauthenticated — any caller may discover the server's api_roots. 
@Injectable({
  providedIn: 'root'
})
export class TaxiiDiscoveryService {

  // URL to web api
  private baseUrl = '/taxii2';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * discovery returns the TAXII 2.1 Discovery resource.
   */
  discovery() {
    return this.rest.get<object>(`${this.baseUrl}`);
  }

}
