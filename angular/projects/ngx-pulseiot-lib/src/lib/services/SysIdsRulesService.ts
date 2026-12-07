
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { SeverityTypeCode } from '../model';
import { RuleActivityStatusCode } from '../model';
import { EventTypeCode } from '../model';
import { EntitiesResponse } from '../model';
import { IdsRule } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';

// SysIdsRulesEndPoint is a list of rules related actions for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysIdsRulesService {

  // URL to web api
  private baseUrl = '/sys/ids-rules';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new rule configuration
   */
  create(body?: IdsRule) {
    return this.rest.put<EntityResponse<IdsRule>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing rule configuration
   */
  update(body?: IdsRule) {
    return this.rest.patch<EntityResponse<IdsRule>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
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
    return this.rest.get<EntityResponse<IdsRule>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find rules by query
   */
  find(streamId?: string, search?: string, eventSeverity?: SeverityTypeCode[], activityStatus?: RuleActivityStatusCode[], eventType?: EventTypeCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (eventSeverity != null) { params.push(`eventSeverity=${encodeURIComponent(String(eventSeverity))}`); }
    if (activityStatus != null) { params.push(`activityStatus=${encodeURIComponent(String(activityStatus))}`); }
    if (eventType != null) { params.push(`eventType=${encodeURIComponent(String(eventType))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<IdsRule>>(`${this.baseUrl}`, ...params);
  }

}
