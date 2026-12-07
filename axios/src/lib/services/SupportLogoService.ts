
import { RestUtils } from '../../rest-utils';

// SupportLogoEndPoint serves the telco logo image for use in HTML emails 
// This endpoint is public (no API key or token required) to allow embedding in emails 
export class SupportLogoService {

  // URL to web api
  private baseUrl = '/support/logo';

  // Class constructor
  constructor(private apiUrl: string, private rest: RestUtils) {
    this.baseUrl = apiUrl + this.baseUrl;
  }

  /**
   * getLogoImage returns the telco logo image as PNG
   * Fallback logic: TELCO_LOGO -> TELCO_LOGO_DARK -> default system logo
   */
  getLogoImage() {
    return this.rest.download(`export`,`${this.baseUrl}`);
  }

}
