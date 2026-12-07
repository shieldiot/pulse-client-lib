
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EntitiesResponse } from '../model';
import { TimeSeries } from '../model';
import { GraphSeries } from '../model';
import { Report } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';

// UsrReportsEndPoint is a list of system reports related actions 
@Injectable({
  providedIn: 'root'
})
export class UsrReportsService {

  // URL to web api
  private baseUrl = '/reports';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new report
   */
  create(body?: Report) {
    return this.rest.put<EntityResponse<Report>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing report
   */
  update(body?: Report) {
    return this.rest.patch<EntityResponse<Report>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete report
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single report by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Report>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find reports by query
   */
  find(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Report>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Create PDF compliance report
   */
  getComplianceReport(streamId?: string, from?: number, to?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }

		return this.rest.download(`usr-reports`,`${this.baseUrl}/compliance`, ...params);
  }

  /**
   * Create PDF compliance report and send it by mail to the user's email
   */
  getComplianceReportByMail(streamId?: string, from?: number, to?: number, addresses?: string[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (addresses != null) { params.push(`addresses=${encodeURIComponent(String(addresses))}`); }

		return this.rest.get<ActionResponse>(`${this.baseUrl}/compliance-by-mail`, ...params);
  }

  /**
   * Create PDF insights report and send it by mail to the user's email
   */
  getInsightsReportByMail(streamId?: string, from?: number, to?: number, addresses?: string[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (addresses != null) { params.push(`addresses=${encodeURIComponent(String(addresses))}`); }

		return this.rest.get<ActionResponse>(`${this.baseUrl}/insights-by-mail`, ...params);
  }

  /**
   * Send the weekly digest email on demand for the caller's account
   */
  sendWeeklyDigest(from?: number, to?: number, addresses?: string[]) {
    const params = [];
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (addresses != null) { params.push(`addresses=${encodeURIComponent(String(addresses))}`); }

		return this.rest.get<ActionResponse>(`${this.baseUrl}/weekly-digest`, ...params);
  }

  /**
   * Get network activity over time histogram over the provided time period
   */
  getNetworkActivityOverTime(streamId?: string, from?: number, to?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }

		return this.rest.get<EntityResponse<TimeSeries<number>>>(`${this.baseUrl}/network-activity-over-time`, ...params);
  }

  /**
   * Get device groups by communication frequency over the provided time period
   */
  getDeviceGroupsByCommunicationFrequency(streamId?: string, from?: number, to?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }

		return this.rest.get<EntityResponse<GraphSeries<string, number>>>(`${this.baseUrl}/device-groups-by-communication-frequency`, ...params);
  }

  /**
   * Get device distribution by number of destinations over the provided time period
   */
  getDeviceDistributionByNumberOfDestinations(streamId?: string, from?: number, to?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }

		return this.rest.get<EntityResponse<GraphSeries<string, number>>>(`${this.baseUrl}/device-distribution-by-number-of-destinations`, ...params);
  }

}
