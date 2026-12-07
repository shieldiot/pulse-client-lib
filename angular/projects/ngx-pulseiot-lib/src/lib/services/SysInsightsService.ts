
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { InsightSpec } from '../model';
import { InsightQuery } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';

// SysInsightsEndPoint is a list of insights related actions for system administrator 
@Injectable({
  providedIn: 'root'
})
export class SysInsightsService {

  // URL to web api
  private baseUrl = '/sys/insights';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new Insight Query configuration
   */
  createQuery(body?: InsightQuery) {
    return this.rest.put<EntityResponse<InsightQuery>>(`${this.baseUrl}/query`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing Insight Query configuration
   */
  updateQuery(body?: InsightQuery) {
    return this.rest.patch<EntityResponse<InsightQuery>>(`${this.baseUrl}/query`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete Insight Query configuration
   */
  deleteQuery(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/query/${id}`);
  }

  /**
   * Get a single Insight Query by id
   */
  getQuery(id?: string) {
    return this.rest.get<EntityResponse<InsightQuery>>(`${this.baseUrl}/query/${id}`);
  }

  /**
   * Find Insight Queries by query
   */
  findQueries(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<InsightQuery>>(`${this.baseUrl}/query`, ...params);
  }

  /**
   * Create new Insight Spec configuration
   */
  createSpec(body?: InsightSpec) {
    return this.rest.put<EntityResponse<InsightSpec>>(`${this.baseUrl}/spec`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing Insight Spec configuration
   */
  updateSpec(body?: InsightSpec) {
    return this.rest.patch<EntityResponse<InsightSpec>>(`${this.baseUrl}/spec`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete Insight Spec configuration
   */
  deleteSpec(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/spec/${id}`);
  }

  /**
   * Get a single Insight Spec by id
   */
  getSpec(id?: string) {
    return this.rest.get<EntityResponse<InsightSpec>>(`${this.baseUrl}/spec/${id}`);
  }

  /**
   * Find Insight Specs by query
   */
  findSpecs(accountId?: string, streamId?: string, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<InsightSpec>>(`${this.baseUrl}/spec`, ...params);
  }

  /**
   * Find Insight Specs by query but returns list of InsightQuery
   */
  findSpecsQueries(accountId?: string, streamId?: string, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<InsightQuery>>(`${this.baseUrl}/spec-queries`, ...params);
  }

}
