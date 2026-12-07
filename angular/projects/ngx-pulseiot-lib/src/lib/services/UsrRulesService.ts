
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EventTypeCode } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { SeverityTypeCode } from '../model';
import { TimeSeries } from '../model';
import { Distribution } from '../model';
import { Rule } from '../model';
import { EntityResponse } from '../model';
import { RuleWithSQL } from '../model';
import { RuleActivityStatusCode } from '../model';

// UsrRulesEndPoint is a list of rules related actions 
@Injectable({
  providedIn: 'root'
})
export class UsrRulesService {

  // URL to web api
  private baseUrl = '/rules';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new rule configuration
   */
  create(body?: Rule) {
    return this.rest.put<EntityResponse<Rule>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing rule configuration
   */
  update(body?: Rule) {
    return this.rest.patch<EntityResponse<Rule>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete rule configuration
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single rule by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Rule>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single rule with computed SQL statement by rule's id
   */
  getWithSQL(id?: string) {
    return this.rest.get<EntityResponse<RuleWithSQL>>(`${this.baseUrl}/sql/${id}`);
  }

  /**
   * Get a all active rules fro stream id  with computed SQL statement
   */
  getWithSQLByStreamId(streamId?: string) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }

		return this.rest.get<EntitiesResponse<RuleWithSQL>>(`${this.baseUrl}/sql`, ...params);
  }

  /**
   * Find rules by query
   */
  find(streamId?: string, search?: string, from?: number, to?: number, eventSeverity?: SeverityTypeCode[], activityStatus?: RuleActivityStatusCode[], eventType?: EventTypeCode[], includeSysRules?: boolean, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (eventSeverity != null) { params.push(`eventSeverity=${encodeURIComponent(String(eventSeverity))}`); }
    if (activityStatus != null) { params.push(`activityStatus=${encodeURIComponent(String(activityStatus))}`); }
    if (eventType != null) { params.push(`eventType=${encodeURIComponent(String(eventType))}`); }
    if (includeSysRules != null) { params.push(`includeSysRules=${encodeURIComponent(String(includeSysRules))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Rule>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Analyze rule configuration against historic data
   */
  analyze(from?: number, to?: number, interval?: number, size?: number, body?: Rule) {
    const params = [];
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (interval != null) { params.push(`interval=${encodeURIComponent(String(interval))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.post<EntityResponse<TimeSeries<number>>>(`${this.baseUrl}/analyze`, typeof body === 'object' ? JSON.stringify(body) : body, ...params);
  }

  /**
   * Get rules distribution by severity filtered by query
   */
  countBySeverity(streamId?: string, search?: string, from?: number, to?: number, eventSeverity?: SeverityTypeCode[], activityStatus?: RuleActivityStatusCode[], eventType?: EventTypeCode[], includeSysRules?: boolean) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (eventSeverity != null) { params.push(`eventSeverity=${encodeURIComponent(String(eventSeverity))}`); }
    if (activityStatus != null) { params.push(`activityStatus=${encodeURIComponent(String(activityStatus))}`); }
    if (eventType != null) { params.push(`eventType=${encodeURIComponent(String(eventType))}`); }
    if (includeSysRules != null) { params.push(`includeSysRules=${encodeURIComponent(String(includeSysRules))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-severity`, ...params);
  }

  /**
   * Get alerts count by rule filtered by query
   */
  countAlertsByRule(streamId?: string, search?: string, from?: number, to?: number, eventSeverity?: SeverityTypeCode[], activityStatus?: RuleActivityStatusCode[], eventType?: EventTypeCode[], includeSysRules?: boolean) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (eventSeverity != null) { params.push(`eventSeverity=${encodeURIComponent(String(eventSeverity))}`); }
    if (activityStatus != null) { params.push(`activityStatus=${encodeURIComponent(String(activityStatus))}`); }
    if (eventType != null) { params.push(`eventType=${encodeURIComponent(String(eventType))}`); }
    if (includeSysRules != null) { params.push(`includeSysRules=${encodeURIComponent(String(includeSysRules))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count-alerts/by-rule-id`, ...params);
  }

}
