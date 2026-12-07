
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { Distribution } from '../model';
import { EntityResponse } from '../model';

// SysStatisticsEndPoint is a list of statistics for system administrator only 
@Injectable({
  providedIn: 'root'
})
export class SysStatisticsService {

  // URL to web api
  private baseUrl = '/sys/statistics';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Get accounts statistics
   */
  getAccountsCount(field?: string) {
    return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/accounts/${field}`);
  }

  /**
   * Get accounts statistics
   */
  getStreamsCount(field?: string) {
    return this.rest.get<EntityResponse<Distribution<string>>>(`${this.baseUrl}/streams/${field}`);
  }

  /**
   * Get accounts statistics
   */
  getDevicesCount(field?: string) {
    return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/devices/${field}`);
  }

  /**
   * Get accounts statistics
   */
  getUsersCount(field?: string) {
    return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/users/${field}`);
  }

}
