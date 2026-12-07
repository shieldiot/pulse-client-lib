
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { Integration } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { IntegrationTemplate } from '../model';

// UsrIntegrationsEndPoint is a list of integration related actions 
@Injectable({
  providedIn: 'root'
})
export class UsrIntegrationsService {

  // URL to web api
  private baseUrl = '/integrations';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new integration configuration
   */
  create(body?: Integration) {
    return this.rest.put<EntityResponse<Integration>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing integration configuration
   */
  update(body?: Integration) {
    return this.rest.patch<EntityResponse<Integration>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete integration configuration
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single Integration by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Integration>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find integrations by query
   * Returns the combined set: per-account integrations matching the account /
   * stream filter, plus all system integration records (which are system-wide
   * and carry no accountId). The merge is performed by IntegrationsService.
   */
  find(accountId?: string, streamId?: string, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Integration>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Validate format of the templates in the fields
   */
  validate(body?: Integration) {
    return this.rest.post<EntityResponse<Integration>>(`${this.baseUrl}/validate`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Test the integration with pseudo data
   */
  test(body?: Integration) {
    return this.rest.post<EntityResponse<Integration>>(`${this.baseUrl}/test`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Find available integration templates (read-only for users).
   */
  findTemplates(search?: string, trigger?: number, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (trigger != null) { params.push(`trigger=${encodeURIComponent(String(trigger))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<IntegrationTemplate>>(`${this.baseUrl}/templates`, ...params);
  }

  /**
   * Get a single integration template by id (read-only for users).
   */
  getTemplate(id?: string) {
    return this.rest.get<EntityResponse<IntegrationTemplate>>(`${this.baseUrl}/templates/:id`);
  }

}
