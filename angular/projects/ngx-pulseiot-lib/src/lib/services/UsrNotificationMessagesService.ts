
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { ActionResponse } from '../model';
import { EntityResponse } from '../model';
import { NotificationMessageDTO } from '../model';
import { EntitiesResponse } from '../model';

// UsrNotificationMessagesEndPoint notification messages related actions for the user 
@Injectable({
  providedIn: 'root'
})
export class UsrNotificationMessagesService {

  // URL to web api
  private baseUrl = '/notification-messages';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Get a single notification message by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<NotificationMessageDTO>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find notification messages for the current user
   */
  find(isRead?: boolean, sort?: string, page?: number, size?: number) {
    const params = [];
    if (isRead != null) { params.push(`isRead=${encodeURIComponent(String(isRead))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<NotificationMessageDTO>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Mark a specific notification as read
   */
  markAsRead(id?: string) {
    return this.rest.patch<ActionResponse>(`${this.baseUrl}/${id}/read`, '');
  }

  /**
   * Mark all notifications as read for the current user
   */
  markAllAsRead() {
    return this.rest.patch<ActionResponse>(`${this.baseUrl}/mark-all-read`, '');
  }

}
