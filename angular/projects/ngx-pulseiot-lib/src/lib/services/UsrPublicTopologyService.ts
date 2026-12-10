
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { PublicNetworkSnapshot } from '../model';
import { PublicTopologyDevicesParams } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { Device } from '../model';
import { PublicTopologyTimelineParams } from '../model';
import { PrivateTopologyQueryParseParams } from '../model';
import { PrivateNetworkQueryResult } from '../model';
import { TimeDataPoint } from '../model';
import { EntityResponse } from '../model';

// UsrPublicTopologyEndPoint serves the Public Network (internet services) topology view (SHIEL-7387). 
@Injectable({
  providedIn: 'root'
})
export class UsrPublicTopologyService {

  // URL to web api
  private baseUrl = '/network/public-topology';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Get the public network topology snapshot of a stream (built from the daily archive + enriched)
   */
  getSnapshot(streamId?: string, snapshotTime?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (snapshotTime != null) { params.push(`snapshotTime=${encodeURIComponent(String(snapshotTime))}`); }

		return this.rest.get<EntityResponse<PublicNetworkSnapshot>>(`${this.baseUrl}/snapshot`, ...params);
  }

  /**
   * Get the distinct device count for the given target rows
   */
  countDevices(body?: PublicTopologyDevicesParams) {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/devices/count`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Get the paged device list for the given target rows
   */
  findDevices(body?: PublicTopologyDevicesParams) {
    return this.rest.post<EntitiesResponse<Device>>(`${this.baseUrl}/devices/find`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Export the device list for the given target rows as a file
   */
  exportDevices(format?: string, body?: PublicTopologyDevicesParams) {
    return this.rest.download(`usr-public-topology`,`${this.baseUrl}/devices/export/${format}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Get the sessions-per-day timeline for the given target rows
   */
  sessionsTimeline(body?: PublicTopologyTimelineParams) {
    return this.rest.post<TimeDataPoint<number>[]>(`${this.baseUrl}/sessions-timeline`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Parse a free-text query into Public Network filter conditions via the AI query builder
   */
  parse(body?: PrivateTopologyQueryParseParams) {
    return this.rest.post<EntityResponse<PrivateNetworkQueryResult>>(`${this.baseUrl}/query/parse`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

}
