
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

// SupportLogoEndPoint serves the telco logo image for use in HTML emails 
// This endpoint is public (no API key or token required) to allow embedding in emails 
@Injectable({
  providedIn: 'root'
})
export class SupportLogoService {

  // URL to web api
  private baseUrl = '/support/logo';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * getLogoImage returns the telco logo image as PNG
   * Fallback logic: TELCO_LOGO -> TELCO_LOGO_DARK -> default system logo
   */
  getLogoImage() {
    return this.rest.download(`export`,`${this.baseUrl}`);
  }

}
