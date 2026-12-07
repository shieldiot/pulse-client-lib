
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { SimpleEntity } from '../model';
import { EntityResponse } from '../model';
import { EntitiesResponse } from '../model';
import { MaliciousIPData } from '../model';
import { TimeSeries } from '../model';
import { MaliciousIpCard } from '../model';
import { Event } from '../model';
import { EventTypeCode } from '../model';
import { SeverityTypeCode } from '../model';
import { EventStatusCode } from '../model';
import { EventWithDevice } from '../model';
import { ActionResponse } from '../model';
import { Tuple } from '../model';
import { EventCategoryCode } from '../model';
import { RuleTypeCode } from '../model';
import { Distribution } from '../model';

// UsrEventsEndPoint events related actions for the operator 
@Injectable({
  providedIn: 'root'
})
export class UsrEventsService {

  // URL to web api
  private baseUrl = '/events';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Get a single event by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Event>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find events by query
   */
  find(streamId?: string, deviceId?: string, alertId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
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

		return this.rest.get<EntitiesResponse<Event>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Export events by query to a file in a stream of CSV | JSON | XML | XLSX
   */
  export(format?: string, streamId?: string, deviceId?: string, alertId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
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

		return this.rest.download(`usr-events`,`${this.baseUrl}/export/${format}`, ...params);
  }

  /**
   * Export event source file as a stream of source file (pcap)
   */
  exportSource(id?: string) {
    return this.rest.download(`usr-events`,`${this.baseUrl}/${id}/export_source`);
  }

  /**
   * Get top 10 events by their severity and time
   */
  findTop(streamId?: string, deviceId?: string, alertId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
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

		return this.rest.get<EntitiesResponse<EventWithDevice>>(`${this.baseUrl}/top`, ...params);
  }

  /**
   * Get top 10 events by their severity and time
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
   * Get events distribution by type filtered by query
   */
  countByType(streamId?: string, deviceId?: string, alertId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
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
   * Get events distribution by status filtered by query
   */
  countByStatus(streamId?: string, deviceId?: string, alertId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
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
   * Get events distribution by severity filtered by query
   */
  countBySeverity(streamId?: string, deviceId?: string, alertId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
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
   * Get events distribution by rule filtered by query
   */
  countByRule(streamId?: string, deviceId?: string, alertId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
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
   * Get events distribution by category filtered by query
   */
  countByCategory(streamId?: string, deviceId?: string, alertId?: string, search?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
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
   * Get events histogram over the provided time period
   */
  eventsTimeline(streamId?: string, deviceId?: string, alertId?: string, dimension?: string, from?: number, to?: number, type?: EventTypeCode[], severity?: SeverityTypeCode[], category?: EventCategoryCode[], status?: EventStatusCode[], ruleId?: string[], targetIp?: string, ruleType?: RuleTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (alertId != null) { params.push(`alertId=${encodeURIComponent(String(alertId))}`); }
    if (dimension != null) { params.push(`dimension=${encodeURIComponent(String(dimension))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (severity != null) { params.push(`severity=${encodeURIComponent(String(severity))}`); }
    if (category != null) { params.push(`category=${encodeURIComponent(String(category))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (ruleId != null) { params.push(`ruleId=${encodeURIComponent(String(ruleId))}`); }
    if (targetIp != null) { params.push(`targetIp=${encodeURIComponent(String(targetIp))}`); }
    if (ruleType != null) { params.push(`ruleType=${encodeURIComponent(String(ruleType))}`); }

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
   * Get devices at risk number for specific events criteria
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

		return this.rest.get<EntitiesResponse<SimpleEntity<Tuple<string, string>>>>(`${this.baseUrl}/ip-lookup`, ...params);
  }

  /**
   * Find events by query
   */
  findByInsightContext(streamId?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Event>>(`${this.baseUrl}/find-by-insight-context`, ...params);
  }

}
