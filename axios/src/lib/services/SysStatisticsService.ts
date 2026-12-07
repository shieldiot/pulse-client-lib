
import { RestUtils } from '../../rest-utils';

import { EntityResponse } from '../model';
import { Distribution } from '../model';

// SysStatisticsEndPoint is a list of statistics for system administrator only 
export class SysStatisticsService {

  // URL to web api
  private baseUrl = '/sys/statistics';

  // Class constructor
  constructor(private apiUrl: string, private rest: RestUtils) {
    this.baseUrl = apiUrl + this.baseUrl;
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
