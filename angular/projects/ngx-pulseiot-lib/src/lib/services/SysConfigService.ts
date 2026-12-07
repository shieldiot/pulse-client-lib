
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { ConfigParams } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { ConfigParam } from '../model';
import { EntityResponse } from '../model';

// SysConfigEndPoint is a list of groups related actions for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysConfigService {

  // URL to web api
  private baseUrl = '/sys/config';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new configuration parameter
   */
  create(body?: ConfigParam) {
    return this.rest.put<EntityResponse<ConfigParam>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing configuration parameter
   */
  update(body?: ConfigParam) {
    return this.rest.patch<EntityResponse<ConfigParam>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update group of configuration parameters in a batch
   */
  updateGroup(body?: ConfigParams) {
    return this.rest.patch<EntityResponse<ConfigParams>>(`${this.baseUrl}/update-group`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete configuration parameter
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single configuration parameter
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<ConfigParam>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find configuration parameters by query
   */
  keys(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<ConfigParam>>(`${this.baseUrl}/keys`, ...params);
  }

  /**
   * Find configuration parameters by query
   */
  find(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<ConfigParam>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Test email template by configId
   */
  testEmailTemplate(configId?: string, addresses?: string[]) {
    const params = [];
    if (configId != null) { params.push(`configId=${encodeURIComponent(String(configId))}`); }
    if (addresses != null) { params.push(`addresses=${encodeURIComponent(String(addresses))}`); }

		return this.rest.get<ActionResponse>(`${this.baseUrl}/test-email-template`, ...params);
  }

}
