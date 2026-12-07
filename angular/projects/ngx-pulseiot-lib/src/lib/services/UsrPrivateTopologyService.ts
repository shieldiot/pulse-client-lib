
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { PrivateNetworkSnapshot } from '../model';
import { PrivateTopologyChanges } from '../model';
import { PrivateTopologyDevicesParams } from '../model';
import { PrivateTopologyQueryParseParams } from '../model';
import { PrivateNetworkQueryResult } from '../model';
import { EntitiesResponse } from '../model';
import { PrivateTopologyTimelineParams } from '../model';
import { TimeDataPoint } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { Device } from '../model';

// UsrPrivateTopologyEndPoint serves the Private Network (internal, non-fleet) topology view. 
@Injectable({
  providedIn: 'root'
})
export class UsrPrivateTopologyService {

  // URL to web api
  private baseUrl = '/network/private-topology';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Get the private (non-fleet) network topology snapshot for a stream (read from GCS + enriched)
   */
  getSnapshot(streamId?: string, snapshotTime?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (snapshotTime != null) { params.push(`snapshotTime=${encodeURIComponent(String(snapshotTime))}`); }

		return this.rest.get<EntityResponse<PrivateNetworkSnapshot>>(`${this.baseUrl}/snapshot`, ...params);
  }

  /**
   * Get the structural changes of a snapshot day compared with the 7 days before it
   */
  getChanges(streamId?: string, snapshotTime?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (snapshotTime != null) { params.push(`snapshotTime=${encodeURIComponent(String(snapshotTime))}`); }

		return this.rest.get<EntityResponse<PrivateTopologyChanges>>(`${this.baseUrl}/changes`, ...params);
  }

  /**
   * Get the distinct device count for the given connections
   */
  countDevices(body?: PrivateTopologyDevicesParams) {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/devices/count`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Get the paged device list for the given connections
   */
  findDevices(body?: PrivateTopologyDevicesParams) {
    return this.rest.post<EntitiesResponse<Device>>(`${this.baseUrl}/devices`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Export the device list for the given connections as a file
   */
  exportDevices(format?: string, body?: PrivateTopologyDevicesParams) {
    return this.rest.download(`usr-private-topology`,`${this.baseUrl}/devices/export/${format}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Get the sessions-per-day timeline for the given connections
   */
  sessionsTimeline(body?: PrivateTopologyTimelineParams) {
    return this.rest.post<TimeDataPoint<number>[]>(`${this.baseUrl}/sessions-timeline`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Translate a free-text description into Private Network filter conditions (AI query builder)
   */
  parse(body?: PrivateTopologyQueryParseParams) {
    return this.rest.post<EntityResponse<PrivateNetworkQueryResult>>(`${this.baseUrl}/query/parse`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

}
