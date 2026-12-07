
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { Integration } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { StixCollectionView } from '../model';
import { StixIndicatorView } from '../model';
import { IntegrationTemplate } from '../model';

// SysIntegrationEndPoint is the system-administrator view of integration 
// management. It mirrors the user-facing /integrations endpoint (CRUD + find, 
// validate, test, templates) and additionally exposes the system-level 
// STIX/TAXII feed actions (rotate-token, collection) — replacing the dedicated 
// /sys/stix-taxii endpoint. 
@Injectable({
  providedIn: 'root'
})
export class SysIntegrationsService {

  // URL to web api
  private baseUrl = '/sys/integration';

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
   */
  find(streamId?: string, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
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
   * Mint or rotate the system STIX/TAXII bearer token. The raw token is returned
   * exactly once; only its bcrypt hash is persisted, so the caller MUST capture
   * it immediately.
   */
  rotateToken() {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/rotate-token`, '');
  }

  /**
   * Get the system STIX/TAXII collection view, including the firewall-polling URL.
   */
  getCollection() {
    return this.rest.get<EntityResponse<StixCollectionView>>(`${this.baseUrl}/collection`);
  }

  /**
   * Find indicators of the system STIX/TAXII feed (blocked IPs)
   */
  findStixIndicators(search?: string, revoked?: string, accountId?: string, from?: number, to?: number, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (revoked != null) { params.push(`revoked=${encodeURIComponent(String(revoked))}`); }
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<StixIndicatorView>>(`${this.baseUrl}/stix/indicators`, ...params);
  }

  /**
   * Unblock an IP of the system STIX/TAXII feed by indicator id
   */
  unblockStixIndicator(id?: string) {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/stix/indicators/${id}/unblock`, '');
  }

  /**
   * Find available integration templates.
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
   * Get a single integration template by id.
   */
  getTemplate(id?: string) {
    return this.rest.get<EntityResponse<IntegrationTemplate>>(`${this.baseUrl}/templates/:id`);
  }

}
