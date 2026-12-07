
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { RuleTemplate } from '../model';
import { EntityResponse } from '../model';

// SysRuleTemplatesEndPoint is a list of rule templates related actions for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysRuleTemplatesService {

  // URL to web api
  private baseUrl = '/sys/rule-templates';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new rule template configuration
   */
  create(body?: RuleTemplate) {
    return this.rest.put<EntityResponse<RuleTemplate>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing rule template configuration
   */
  update(body?: RuleTemplate) {
    return this.rest.patch<EntityResponse<RuleTemplate>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete rule template configuration
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single rule template by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<RuleTemplate>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find rule templates by query
   */
  find(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<RuleTemplate>>(`${this.baseUrl}`, ...params);
  }

}
