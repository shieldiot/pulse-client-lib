
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EntitiesResponse } from '../model';
import { Insight } from '../model';
import { SeverityTypeCode } from '../model';
import { EntityResponse } from '../model';
import { Distribution } from '../model';
import { ActionResponse } from '../model';
import { InsightFinding } from '../model';

// UsrInsightsEndPoint is a list of insights related actions 
@Injectable({
  providedIn: 'root'
})
export class UsrInsightsService {

  // URL to web api
  private baseUrl = '/insights';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Find daily insights
   */
  getDailyInsights(dayId?: string) {
    return this.rest.get<EntitiesResponse<Insight>>(`${this.baseUrl}/daily/${dayId}`);
  }

  /**
   * Find insights by query
   */
  find(streamId?: string, search?: string, from?: number, to?: number, sort?: string, page?: number, size?: number, severity?: SeverityTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }

		return this.rest.get<EntitiesResponse<Insight>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Get a single insight by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Insight>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Delete insight (ShieldIoT Super Users only)
   */
  delete(id?: string, reason?: string) {
    const params = [];
    if (reason != null) { params.push(`reason=${encodeURIComponent(String(reason))}`); }

		return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`, ...params);
  }

  /**
   * Find deleted findings, the newest delete first (ShieldIoT Super Users only)
   */
  findDeleted(streamId?: string) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }

		return this.rest.get<EntitiesResponse<InsightFinding>>(`${this.baseUrl}/deleted`, ...params);
  }

  /**
   * Restore a deleted finding and the insights hidden by the delete (ShieldIoT Super Users only)
   */
  restore(findingId?: string) {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/deleted/${findingId}/restore`, '');
  }

  /**
   * Change insight severity (ShieldIoT Super Users only)
   */
  setSeverity(id?: string, severity?: SeverityTypeCode) {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/${id}/severity/${severity}`, '');
  }

  /**
   * Get alerts distribution by severity filtered by query
   */
  countAlertsBySeverity(id?: string) {
    return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count-alerts/by-severity/${id}`);
  }

}
