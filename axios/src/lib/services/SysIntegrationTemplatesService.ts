
import { RestUtils } from '../../rest-utils';

import { IntegrationTemplate } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { EntitiesResponse } from '../model';

// SysIntegrationTemplatesEndPoint manages system-level CRUD for IntegrationTemplate entities. 
export class SysIntegrationTemplatesService {

  // URL to web api
  private baseUrl = '/sys/integration-templates';

  // Class constructor
  constructor(private apiUrl: string, private rest: RestUtils) {
    this.baseUrl = apiUrl + this.baseUrl;
  }

  /**
   * Create a new integration template.
   */
  create(body?: IntegrationTemplate) {
    return this.rest.put<EntityResponse<IntegrationTemplate>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update an existing integration template.
   */
  update(body?: IntegrationTemplate) {
    return this.rest.patch<EntityResponse<IntegrationTemplate>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete an integration template by id.
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single integration template by id.
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<IntegrationTemplate>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find integration templates by query.
   */
  find(search?: string, trigger?: number, isSystem?: boolean, sort?: string, page?: number, size?: number) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (trigger != null) { params.push(`trigger=${encodeURIComponent(String(trigger))}`); }
    if (isSystem != null) { params.push(`isSystem=${encodeURIComponent(String(isSystem))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<IntegrationTemplate>>(`${this.baseUrl}`, ...params);
  }

}
