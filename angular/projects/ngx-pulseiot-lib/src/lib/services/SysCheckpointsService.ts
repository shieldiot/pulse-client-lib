
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { TimeSeries } from '../model';
import { EntityResponse } from '../model';
import { Checkpoint } from '../model';
import { EntitiesResponse } from '../model';

// SysCheckpointsEndPoint is a list of checkpoint queries for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysCheckpointsService {

  // URL to web api
  private baseUrl = '/sys/checkpoints';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Get a single checkpoint
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Checkpoint>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find checkpoints by query
   */
  find(from?: number, to?: number, accountId?: string, streamId?: string, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Checkpoint>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Get checkpoints count overtime
   */
  timeline(from?: number, to?: number, accountId?: string, streamId?: string, field?: string, timeField?: string) {
    const params = [];
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (field != null) { params.push(`field=${encodeURIComponent(String(field))}`); }
    if (timeField != null) { params.push(`timeField=${encodeURIComponent(String(timeField))}`); }

		return this.rest.get<EntityResponse<TimeSeries<number>>>(`${this.baseUrl}/timeline`, ...params);
  }

}
