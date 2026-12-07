
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { User } from '../model';
import { EntityResponse } from '../model';
import { UserMemberships } from '../model';
import { ActionResponse } from '../model';
import { UserTypeCode } from '../model';
import { UserStatusCode } from '../model';
import { EntitiesResponse } from '../model';

// SysUsersEndPoint is a list of users related actions for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysUsersService {

  // URL to web api
  private baseUrl = '/sys/users';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new user
   */
  create(provisionInAuth0?: boolean, body?: User) {
    const params = [];
    if (provisionInAuth0 != null) { params.push(`provisionInAuth0=${encodeURIComponent(String(provisionInAuth0))}`); }

		return this.rest.put<EntityResponse<User>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body, ...params);
  }

  /**
   * Create new user with all its accounts memberships
   */
  createMembership(body?: UserMemberships) {
    return this.rest.post<EntityResponse<UserMemberships>>(`${this.baseUrl}/memberships`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing user
   */
  update(body?: User) {
    return this.rest.patch<EntityResponse<User>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete user and remove all its memberships
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single user by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<User>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find users by query
   */
  find(search?: string, type?: UserTypeCode[], status?: UserStatusCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<User>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Update default account
   */
  setDefaultAccount(id?: string, accountId?: string) {
    return this.rest.patch<ActionResponse>(`${this.baseUrl}/${id}/${accountId}`, '');
  }

  /**
   * Get access token
   */
  getAccessToken(id?: string) {
    return this.rest.get<ActionResponse>(`${this.baseUrl}/${id}/access-token`);
  }

}
