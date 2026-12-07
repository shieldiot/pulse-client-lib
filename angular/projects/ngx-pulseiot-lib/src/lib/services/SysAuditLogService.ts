
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EntityResponse } from '../model';
import { AuditLog } from '../model';
import { EntitiesResponse } from '../model';
import { TimeSeries } from '../model';

// SysAuditLogEndPoint is a list of audit log queries for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysAuditLogService {

  // URL to web api
  private baseUrl = '/sys/audit-log';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Get a single log entry
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<AuditLog>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find log entries by query
   */
  find(from?: number, to?: number, accountId?: string, userId?: string, action?: string, itemType?: string[], itemId?: string, itemName?: string, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (userId != null) { params.push(`userId=${encodeURIComponent(String(userId))}`); }
    if (action != null) { params.push(`action=${encodeURIComponent(String(action))}`); }
    if (itemType != null) { params.push(`itemType=${encodeURIComponent(String(itemType))}`); }
    if (itemId != null) { params.push(`itemId=${encodeURIComponent(String(itemId))}`); }
    if (itemName != null) { params.push(`itemName=${encodeURIComponent(String(itemName))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<AuditLog>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Get histogram of audit log entries over time
   */
  timeline(from?: number, to?: number, accountId?: string, userId?: string, action?: string, itemType?: string[], itemId?: string, itemName?: string, search?: string) {
    const params = [];
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (accountId != null) { params.push(`accountId=${encodeURIComponent(String(accountId))}`); }
    if (userId != null) { params.push(`userId=${encodeURIComponent(String(userId))}`); }
    if (action != null) { params.push(`action=${encodeURIComponent(String(action))}`); }
    if (itemType != null) { params.push(`itemType=${encodeURIComponent(String(itemType))}`); }
    if (itemId != null) { params.push(`itemId=${encodeURIComponent(String(itemId))}`); }
    if (itemName != null) { params.push(`itemName=${encodeURIComponent(String(itemName))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }

		return this.rest.get<EntityResponse<TimeSeries<number>>>(`${this.baseUrl}/timeline`, ...params);
  }

}
