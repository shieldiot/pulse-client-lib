
import { RestUtils } from '../../rest-utils';

import { Group } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { User } from '../model';

// SysGroupsEndPoint is a list of groups related actions for system administrator only 
export class SysGroupsService {

  // URL to web api
  private baseUrl = '/sys/groups';

  // Class constructor
  constructor(private apiUrl: string, private rest: RestUtils) {
    this.baseUrl = apiUrl + this.baseUrl;
  }

  /**
   * Create new group
   */
  create(body?: Group) {
    return this.rest.put<EntityResponse<Group>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing group
   */
  update(body?: Group) {
    return this.rest.patch<EntityResponse<Group>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete group and remove all its memberships
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single group by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Group>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find groups by query
   */
  find(search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Group>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Get list of all users in the group
   */
  getUsers(id?: string) {
    return this.rest.get<EntitiesResponse<User>>(`${this.baseUrl}/${id}/users`);
  }

  /**
   * Add user to the group
   */
  addUser(id?: string, userId?: string) {
    return this.rest.put<ActionResponse>(`${this.baseUrl}/${id}/users/${userId}`, '');
  }

  /**
   * Remove user from the group
   */
  removeUser(id?: string, userId?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}/users/${userId}`);
  }

}
