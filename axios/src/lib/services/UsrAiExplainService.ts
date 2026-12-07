
import { RestUtils } from '../../rest-utils';

import { EntityResponse } from '../model';
import { AIEventDetail } from '../model';

// UsrSuspiciousIPExplainEndPoint provides AI explain functionality for suspicious IP event cards. 
export class UsrAiExplainService {

  // URL to web api
  private baseUrl = '/ai-explain';

  // Class constructor
  constructor(private apiUrl: string, private rest: RestUtils) {
    this.baseUrl = apiUrl + this.baseUrl;
  }

  /**
   * Explain returns cached AI analysis for a suspicious IP, or triggers async analysis if not cached.
   * Demo accounts receive mock analysis from a static resource file instead of calling the feeder.
   */
  explain(ip?: string) {
    return this.rest.get<EntityResponse<AIEventDetail>>(`${this.baseUrl}/suspicious-ip/${ip}`);
  }

}
