
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { ReportSourceCode } from '../model';
import { ReportTypeCode } from '../model';
import { EntitiesResponse } from '../model';
import { ReportInstance } from '../model';

// UsrReportsInstanceEndPoint is a list of system reports related actions 
@Injectable({
  providedIn: 'root'
})
export class UsrReportsInstanceService {

  // URL to web api
  private baseUrl = '/reports-instance';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Update existing report
   */
  update(body?: ReportInstance) {
    return this.rest.patch<EntityResponse<ReportInstance>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete report
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single report by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<ReportInstance>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find reports by query
   */
  find(search?: string, sort?: string, page?: number, size?: number, from?: number, to?: number, reportTriggerSource?: ReportSourceCode[], reportType?: ReportTypeCode[]) {
    const params = [];
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (reportTriggerSource != null) { params.push(`reportTriggerSource=${encodeURIComponent(String(reportTriggerSource))}`); }
    if (reportType != null) { params.push(`reportType=${encodeURIComponent(String(reportType))}`); }

		return this.rest.get<EntitiesResponse<ReportInstance>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Download report file as stream of PDF
   */
  downloadReport(id?: string) {
    return this.rest.download(`usr-reports-instance`,`${this.baseUrl}/${id}/download-report`);
  }

}
