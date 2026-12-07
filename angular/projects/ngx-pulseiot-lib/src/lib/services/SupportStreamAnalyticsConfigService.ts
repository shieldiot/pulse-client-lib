
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { StreamAnalyticsConfig } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';

// SupportStreamAnalyticsConfigEndPoint is a list of AI support related actions for system support only 
@Injectable({
  providedIn: 'root'
})
export class SupportStreamAnalyticsConfigService {

  // URL to web api
  private baseUrl = '/support/stream-analytics-config';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new stream analytics configuration
   */
  create(body?: StreamAnalyticsConfig) {
    return this.rest.put<EntityResponse<StreamAnalyticsConfig>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing stream analytics configuration
   */
  update(body?: StreamAnalyticsConfig) {
    return this.rest.patch<EntityResponse<StreamAnalyticsConfig>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete stream analytics configuration
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single stream analytics configuration
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<StreamAnalyticsConfig>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get an Optimized stream analytics configuration
   */
  getOptimizedStreamAnalytics(id?: string) {
    return this.rest.get<EntityResponse<StreamAnalyticsConfig>>(`${this.baseUrl}/optimized-stream-analytics/${id}`);
  }

  /**
   * Find stream analytics configurations by query
   */
  find(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<StreamAnalyticsConfig>>(`${this.baseUrl}`, ...params);
  }

}
