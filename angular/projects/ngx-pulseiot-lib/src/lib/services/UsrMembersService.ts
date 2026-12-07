
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { MemberRoleCode } from '../model';
import { EntitiesResponse } from '../model';
import { Member } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';

// UsrMembersEndPoint is a list of members related actions for account administrator only 
@Injectable({
  providedIn: 'root'
})
export class UsrMembersService {

  // URL to web api
  private baseUrl = '/members';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new account member
   */
  create(body?: Member) {
    return this.rest.put<EntityResponse<Member>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing member
   */
  update(body?: Member) {
    return this.rest.patch<EntityResponse<Member>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete member
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single member by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Member>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find members by query
   */
  find(userId?: string, role?: MemberRoleCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (userId != null) { params.push(`userId=${encodeURIComponent(String(userId))}`); }
    if (role != null) { params.push(`role=${encodeURIComponent(String(role))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Member>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Find registered emails in the system (for auto complete)
   */
  findEmails(search?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Member>>(`${this.baseUrl}/emails`, ...params);
  }

}
