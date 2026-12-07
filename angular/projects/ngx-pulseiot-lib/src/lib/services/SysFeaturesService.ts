
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EntitiesResponse } from '../model';
import { Feature } from '../model';
import { FeaturesGroup } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';

// SysFeaturesEndPoint is a list of features related actions for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysFeaturesService {

  // URL to web api
  private baseUrl = '/sys/features';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Find features by query
   */
  findFeature(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Feature>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Create new features group
   */
  createGroup(body?: FeaturesGroup) {
    return this.rest.put<EntityResponse<FeaturesGroup>>(`${this.baseUrl}/groups`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing features group
   */
  updateGroup(body?: FeaturesGroup) {
    return this.rest.patch<EntityResponse<FeaturesGroup>>(`${this.baseUrl}/groups`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete features group
   */
  deleteGroup(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/groups/${id}`);
  }

  /**
   * Get a single features group by id
   */
  getGroup(id?: string) {
    return this.rest.get<EntityResponse<FeaturesGroup>>(`${this.baseUrl}/groups/${id}`);
  }

  /**
   * Find features groups by query
   */
  findGroup(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<FeaturesGroup>>(`${this.baseUrl}/groups`, ...params);
  }

}
