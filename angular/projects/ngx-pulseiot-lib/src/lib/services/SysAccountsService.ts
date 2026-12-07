
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { Account } from '../model';
import { EntityResponse } from '../model';
import { AccountSettings } from '../model';
import { ActionResponse } from '../model';
import { Image } from '../model';
import { AccountReportDTO } from '../model';
import { AccountTypeCode } from '../model';
import { AccountStatusCode } from '../model';
import { EntitiesResponse } from '../model';

// SysAccountsEndPoint is a list of account related actions for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysAccountsService {

  // URL to web api
  private baseUrl = '/sys/accounts';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new account
   */
  create(dontCreateStream?: boolean, body?: Account) {
    const params = [];
    if (dontCreateStream != null) { params.push(`dontCreateStream=${encodeURIComponent(String(dontCreateStream))}`); }

		return this.rest.put<EntityResponse<Account>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body, ...params);
  }

  /**
   * Update existing account
   */
  update(body?: Account) {
    return this.rest.patch<EntityResponse<Account>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing account settings
   */
  updateSettings(id?: string, body?: AccountSettings) {
    return this.rest.patch<ActionResponse>(`${this.baseUrl}/${id}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete account and all its content
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single account by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Account>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find accounts by query
   */
  find(search?: string, type?: AccountTypeCode[], status?: AccountStatusCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Account>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Save account logo
   */
  saveLogo(body?: Image) {
    return this.rest.patch<ActionResponse>(`${this.baseUrl}/logo`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Get account logo
   */
  getLogo(id?: string) {
    return this.rest.get<EntityResponse<Image>>(`${this.baseUrl}/logo/${id}`);
  }

  /**
   * Find accounts by query
   */
  findAccountReports(search?: string, type?: AccountTypeCode[], status?: AccountStatusCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<AccountReportDTO>>(`${this.baseUrl}/find-account-reports`, ...params);
  }

  /**
   * Export accounts reports by query to a file
   */
  export(format?: string, search?: string, type?: AccountTypeCode[], status?: AccountStatusCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.download(`export`,`${this.baseUrl}/export/${format}`, ...params);
  }

}
