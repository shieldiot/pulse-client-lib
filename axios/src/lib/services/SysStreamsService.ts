
import { RestUtils } from '../../rest-utils';

import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';
import { Stream } from '../model';

// SysStreamsEndPoint is a list of streams related actions for system administrator only 
export class SysStreamsService {

  // URL to web api
  private baseUrl = '/sys/streams';

  // Class constructor
  constructor(private apiUrl: string, private rest: RestUtils) {
    this.baseUrl = apiUrl + this.baseUrl;
  }

  /**
   * Create new stream configuration
   */
  create(body?: Stream) {
    return this.rest.put<EntityResponse<Stream>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing stream configuration
   */
  update(body?: Stream) {
    return this.rest.patch<EntityResponse<Stream>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete stream configuration
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single stream by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Stream>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find streams by query
   */
  find(accountId?: string, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Stream>>(`${this.baseUrl}`, ...params);
  }

}
