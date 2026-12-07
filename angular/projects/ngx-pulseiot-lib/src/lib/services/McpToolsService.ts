
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EntitiesResponse } from '../model';
import { Device } from '../model';

// McpToolsEndPoint Services for the Agentic AI 
@Injectable({
  providedIn: 'root'
})
export class McpToolsService {

  // URL to web api
  private baseUrl = '/mcp/tools';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Search for all devices in a stream
   */
  getStreamDevices(accountId?: string, streamId?: string, page?: number) {
    const params = [];
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }

		return this.rest.get<EntitiesResponse<Device>>(`${this.baseUrl}/stream-devices`, ...params);
  }

}
