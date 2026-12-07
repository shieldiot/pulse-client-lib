
import { RestUtils } from '../../rest-utils';

import { EntitiesResponse } from '../model';
import { Device } from '../model';

// McpToolsEndPoint Services for the Agentic AI 
export class McpToolsService {

  // URL to web api
  private baseUrl = '/mcp/tools';

  // Class constructor
  constructor(private apiUrl: string, private rest: RestUtils) {
    this.baseUrl = apiUrl + this.baseUrl;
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
