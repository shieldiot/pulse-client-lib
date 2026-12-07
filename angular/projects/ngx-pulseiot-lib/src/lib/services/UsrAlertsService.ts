
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EventCategoryCode } from '../model';
import { TimeSeries } from '../model';
import { Alert } from '../model';
import { EventTypeCode } from '../model';
import { RuleTypeCode } from '../model';
import { EntitiesResponse } from '../model';
import { ActionResponse } from '../model';
import { AlertWithDevice } from '../model';
import { MaliciousIPData } from '../model';
import { Distribution } from '../model';
import { EntityResponse } from '../model';
import { Tuple } from '../model';
import { MaliciousIpCard } from '../model';
import { SeverityTypeCode } from '../model';
import { EventStatusCode } from '../model';
import { StringKeyValue } from '../model';
import { DeviceActionCode } from '../model';

// UsrAlertsEndPoint alerts related actions for the operator 
@Injectable({
  providedIn: 'root'
})
export class UsrAlertsService {

  // URL to web api
  private baseUrl = '/alerts';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Get a single alert by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Alert>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find alerts by query
   */
  find(streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[], sort?: string, page?: number, size?: number, ids?: string[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }
    if (ids != null) { params.push(`ids=${encodeURIComponent(String(ids))}`); }

		return this.rest.get<EntitiesResponse<Alert>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Export alerts by query to a file
   */
  export(format?: string, streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.download(`usr-alerts`,`${this.baseUrl}/export/${format}`, ...params);
  }

  /**
   * Export alerts source file as stream of source file (pcap)
   */
  exportSource(id?: string) {
    return this.rest.download(`usr-alerts`,`${this.baseUrl}/${id}/export_source`);
  }

  /**
   * Apply status on alert
   */
  setStatus(id?: string, status?: EventStatusCode) {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/${id}/status/${status}`, '');
  }

  /**
   * Get top 10 alerts by their severity and time
   */
  findTop(streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[], sort?: string, page?: number, size?: number, ids?: string[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }
    if (ids != null) { params.push(`ids=${encodeURIComponent(String(ids))}`); }

		return this.rest.get<EntitiesResponse<AlertWithDevice>>(`${this.baseUrl}/top`, ...params);
  }

  /**
   * Get top 10 alerts by their severity and time
   */
  findTopMaliciousIPs(streamId?: string, top?: number, from?: number, to?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (top != null) { params.push(`top=${encodeURIComponent(String(top))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }

		return this.rest.get<EntitiesResponse<MaliciousIPData>>(`${this.baseUrl}/top-malicious-ips`, ...params);
  }

  /**
   * Get alerts distribution by type filtered by query
   */
  countByType(streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-type`, ...params);
  }

  /**
   * Get alerts distribution by status filtered by query
   */
  countByStatus(streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-status`, ...params);
  }

  /**
   * Get alerts distribution by severity filtered by query
   */
  countBySeverity(streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-severity`, ...params);
  }

  /**
   * Get alerts distribution by rule filtered by query
   */
  countByRule(streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-rule`, ...params);
  }

  /**
   * Get alerts distribution by category filtered by query
   */
  countByCategory(streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-category`, ...params);
  }

  /**
   * Get current shield as ActionResponse, the Key contains the shield index and the data includes the trend
   */
  getShieldex() {
    return this.rest.get<ActionResponse>(`${this.baseUrl}/shieldex`);
  }

  /**
   * Get alerts histogram over the provided time period
   */
  alertsTimeline(streamId?: string, deviceId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[], dimension?: string) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }
    if (dimension != null) { params.push(`dimension=${encodeURIComponent(String(dimension))}`); }

		return this.rest.get<EntityResponse<TimeSeries<Tuple<number, number>[]>>>(`${this.baseUrl}/timeline`, ...params);
  }

  /**
   * Get shieldex histogram over the provided time period
   */
  shieldexTimeline(streamId?: string, from?: number, to?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }

		return this.rest.get<EntityResponse<TimeSeries<number>>>(`${this.baseUrl}/shieldex/timeline`, ...params);
  }

  /**
   * Get devices at risk number for specific alerts criteria and return the number of devices at risk for specific alerts criteria
   */
  getDevicesAtRisk(streamId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }

		return this.rest.get<ActionResponse>(`${this.baseUrl}/devices-at-risk`, ...params);
  }

  /**
   * Get malicious IP data card for specific malicious IP
   */
  getMaliciousIpCard(streamId?: string, targetIp?: string, from?: number, to?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }

		return this.rest.get<EntityResponse<MaliciousIpCard>>(`${this.baseUrl}/malicious-ip-card`, ...params);
  }

  /**
   * Apply DNS lookup for each IP in the list
   */
  getIpLookup(ip?: string[]) {
    const params = [];
    if (ip != null) { params.push(`ip=${encodeURIComponent(String(ip))}`); }

		return this.rest.get<EntitiesResponse<StringKeyValue>>(`${this.baseUrl}/ip-lookup`, ...params);
  }

  /**
   * Add tag to an alerts
   */
  addTag(id?: string, tag?: string) {
    return this.rest.post<EntityResponse<Alert>>(`${this.baseUrl}/${id}/tags/${tag}`, '');
  }

  /**
   * Delete tag from an alert
   */
  deleteTag(id?: string, tag?: string) {
    return this.rest.delete<EntityResponse<Alert>>(`${this.baseUrl}/${id}/tags/${tag}`);
  }

  /**
   * Apply action on alert
   */
  applyAction(id?: string, action?: DeviceActionCode) {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/${id}/actions/${action}`, '');
  }

  /**
   * Find alerts by query
   */
  findByInsightContext(streamId?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Alert>>(`${this.baseUrl}/find-by-insight-context`, ...params);
  }

}
