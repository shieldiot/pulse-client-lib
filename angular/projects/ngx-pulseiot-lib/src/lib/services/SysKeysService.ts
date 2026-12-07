
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { StringIntValue } from '../model';
import { ApiKey } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';

// SysKeysEndPoint is a list of API Keys related actions for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysKeysService {

  // URL to web api
  private baseUrl = '/sys/keys';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new api key
   */
  create(body?: ApiKey) {
    return this.rest.put<EntityResponse<ApiKey>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing api key
   */
  update(body?: ApiKey) {
    return this.rest.patch<EntityResponse<ApiKey>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete api key
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single API key by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<ApiKey>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find keys by query
   */
  find(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<ApiKey>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Get list of services for the ACL
   */
  listServices() {
    return this.rest.get<EntitiesResponse<StringIntValue>>(`${this.baseUrl}/services`);
  }

}
