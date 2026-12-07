
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

// SupportIconEndPoint serves the weekly digest KPI icons, tinted with the configured brand colour. 
// The source glyphs are monochrome Shield blue. Serving them untinted (as the console's static 
// assets did) means a red-branded telco gets blue KPI icons beside its red logo, so the tint is 
// applied here rather than shipping one icon set per brand. 
// Public (no API key or token) for the same reason as /support/logo: email clients cannot 
// authenticate. It exposes no tenant data — only a brand colour that is already visible in every 
// email and on the login screen. 
@Injectable({
  providedIn: 'root'
})
export class SupportIconService {

  // URL to web api
  private baseUrl = '/support/icon';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * getIconImage returns a brand-tinted KPI icon as PNG.
   */
  getIconImage() {
    return this.rest.download(`export`,`${this.baseUrl}/?name=events|devices|insights`);
  }

}
