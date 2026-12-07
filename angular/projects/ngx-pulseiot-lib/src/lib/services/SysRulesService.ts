
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { TimeSeries } from '../model';
import { RuleWithSQL } from '../model';
import { Rule } from '../model';
import { EntityResponse } from '../model';

// SysRulesEndPoint is a list of rules related actions for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysRulesService {

  // URL to web api
  private baseUrl = '/sys/rules';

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
   * Find rules by query
   */
  find(streamId?: string, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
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
   * Get a single rule with computed SQL statement by rule's id
   */
  getWithSQL(id?: string) {
    return this.rest.get<EntityResponse<RuleWithSQL>>(`${this.baseUrl}/sql/${id}`);
  }

  /**
   * Get  all  active rules from stream id  with computed SQL statement
   */
  getWithSQLByStreamId(streamId?: string) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }

		return this.rest.get<EntitiesResponse<RuleWithSQL>>(`${this.baseUrl}/sql`, ...params);
  }

}
