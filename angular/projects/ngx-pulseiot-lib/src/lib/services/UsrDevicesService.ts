
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { EntitiesResponse } from '../model';
import { NetworkMapTypeCode } from '../model';
import { DeviceReport } from '../model';
import { DevicesMap } from '../model';
import { EntityResponse } from '../model';
import { ActionResponse } from '../model';
import { Distribution } from '../model';
import { NetworkMap } from '../model';
import { TimeSeries } from '../model';
import { TimeSeriesConsumption } from '../model';
import { MapBounds } from '../model';
import { Entities } from '../model';
import { DeviceTypeCode } from '../model';
import { DeviceStatusCode } from '../model';
import { SeverityTypeCode } from '../model';
import { DeviceActionCode } from '../model';
import { DeviceWithEvents } from '../model';
import { Device } from '../model';

// UsrDevicesEndPoint device related actions for the operator 
@Injectable({
  providedIn: 'root'
})
export class UsrDevicesService {

  // URL to web api
  private baseUrl = '/devices';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Create new device
   */
  create(body?: Device) {
    return this.rest.put<EntityResponse<Device>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Create bulk of new devices
   */
  bulkCreate(body?: Entities<Device>) {
    return this.rest.put<EntitiesResponse<Device>>(`${this.baseUrl}/bulk`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Update existing device
   */
  update(body?: Device) {
    return this.rest.patch<EntityResponse<Device>>(`${this.baseUrl}`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Create bulk of new devices
   */
  bulkUpdate(body?: Entities<Device>) {
    return this.rest.patch<EntitiesResponse<Device>>(`${this.baseUrl}/bulk`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Delete device
   */
  delete(id?: string) {
    return this.rest.delete<ActionResponse>(`${this.baseUrl}/${id}`);
  }

  /**
   * Get a single device by id
   */
  get(id?: string) {
    return this.rest.get<EntityResponse<Device>>(`${this.baseUrl}/${id}`);
  }

  /**
   * Find devices by query
   */
  find(streamId?: string, search?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], status?: DeviceStatusCode[], risk?: SeverityTypeCode[], scoreRange?: number[], sort?: string, page?: number, size?: number, ids?: string[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (risk != null) { params.push(`risk=${encodeURIComponent(String(risk))}`); }
    if (scoreRange != null) { params.push(`scoreRange=${encodeURIComponent(String(scoreRange))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }
    if (ids != null) { params.push(`ids=${encodeURIComponent(String(ids))}`); }

		return this.rest.get<EntitiesResponse<Device>>(`${this.baseUrl}`, ...params);
  }

  /**
   * Export devices by query to a file as a stream of CSV | JSON | XML | XLSX
   */
  export(format?: string, streamId?: string, search?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], status?: DeviceStatusCode[], risk?: SeverityTypeCode[], sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (risk != null) { params.push(`risk=${encodeURIComponent(String(risk))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.download(`usr-devices`,`${this.baseUrl}/export/${format}`, ...params);
  }

  /**
   * Upload device list from csv file
   */
  upload(file: File, streamId?: string, ip?: number[], iccid?: number[], imsi?: number[], msisdn?: number[], imei?: number, name?: number, operator?: number, label?: number[], tag?: number[], country?: number, city?: number, street?: number, postal?: number, lon?: number, lat?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (ip != null) { params.push(`ip=${encodeURIComponent(String(ip))}`); }
    if (iccid != null) { params.push(`iccid=${encodeURIComponent(String(iccid))}`); }
    if (imsi != null) { params.push(`imsi=${encodeURIComponent(String(imsi))}`); }
    if (msisdn != null) { params.push(`msisdn=${encodeURIComponent(String(msisdn))}`); }
    if (imei != null) { params.push(`imei=${encodeURIComponent(String(imei))}`); }
    if (name != null) { params.push(`name=${encodeURIComponent(String(name))}`); }
    if (operator != null) { params.push(`operator=${encodeURIComponent(String(operator))}`); }
    if (label != null) { params.push(`label=${encodeURIComponent(String(label))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (country != null) { params.push(`country=${encodeURIComponent(String(country))}`); }
    if (city != null) { params.push(`city=${encodeURIComponent(String(city))}`); }
    if (street != null) { params.push(`street=${encodeURIComponent(String(street))}`); }
    if (postal != null) { params.push(`postal=${encodeURIComponent(String(postal))}`); }
    if (lon != null) { params.push(`lon=${encodeURIComponent(String(lon))}`); }
    if (lat != null) { params.push(`lat=${encodeURIComponent(String(lat))}`); }

		return this.rest.upload<ActionResponse>(file, `${this.baseUrl}/upload`, ...params);
  }

  /**
   * Get list of all existing distinct tags on devices
   */
  getTags(streamId?: string) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }

		return this.rest.get<ActionResponse>(`${this.baseUrl}/tags`, ...params);
  }

  /**
   * Add tag to a device
   */
  addTag(id?: string, tag?: string) {
    return this.rest.post<EntityResponse<Device>>(`${this.baseUrl}/${id}/tags/${tag}`, '');
  }

  /**
   * Delete tag from a device
   */
  deleteTag(id?: string, tag?: string) {
    return this.rest.delete<EntityResponse<Device>>(`${this.baseUrl}/${id}/tags/${tag}`);
  }

  /**
   * Apply action on a device
   */
  applyAction(id?: string, action?: DeviceActionCode) {
    return this.rest.post<ActionResponse>(`${this.baseUrl}/${id}/actions/${action}`, '');
  }

  /**
   * Find top 10 devices by their score and filter criteria
   */
  findTop(streamId?: string, search?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], status?: DeviceStatusCode[], risk?: SeverityTypeCode[], scoreRange?: number[], sort?: string, page?: number, size?: number, ids?: string[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (risk != null) { params.push(`risk=${encodeURIComponent(String(risk))}`); }
    if (scoreRange != null) { params.push(`scoreRange=${encodeURIComponent(String(scoreRange))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }
    if (ids != null) { params.push(`ids=${encodeURIComponent(String(ids))}`); }

		return this.rest.get<EntitiesResponse<DeviceWithEvents>>(`${this.baseUrl}/top`, ...params);
  }

  /**
   * Get device distribution by type filtered by query
   */
  countByType(streamId?: string, search?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], status?: DeviceStatusCode[], risk?: SeverityTypeCode[], scoreRange?: number[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (risk != null) { params.push(`risk=${encodeURIComponent(String(risk))}`); }
    if (scoreRange != null) { params.push(`scoreRange=${encodeURIComponent(String(scoreRange))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-type`, ...params);
  }

  /**
   * Get device distribution by status filtered by query
   */
  countByStatus(streamId?: string, search?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], status?: DeviceStatusCode[], risk?: SeverityTypeCode[], scoreRange?: number[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (risk != null) { params.push(`risk=${encodeURIComponent(String(risk))}`); }
    if (scoreRange != null) { params.push(`scoreRange=${encodeURIComponent(String(scoreRange))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-status`, ...params);
  }

  /**
   * Get device distribution by action filtered by query
   */
  countByAction(streamId?: string, search?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], status?: DeviceStatusCode[], risk?: SeverityTypeCode[], scoreRange?: number[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (risk != null) { params.push(`risk=${encodeURIComponent(String(risk))}`); }
    if (scoreRange != null) { params.push(`scoreRange=${encodeURIComponent(String(scoreRange))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-action`, ...params);
  }

  /**
   * Get network map of devices
   */
  getNetworkMap(streamId?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], id?: string[], mapType?: NetworkMapTypeCode, ips?: string[], limit?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (id != null) { params.push(`id=${encodeURIComponent(String(id))}`); }
    if (mapType != null) { params.push(`mapType=${encodeURIComponent(String(mapType))}`); }
    if (ips != null) { params.push(`ips=${encodeURIComponent(String(ips))}`); }
    if (limit != null) { params.push(`limit=${encodeURIComponent(String(limit))}`); }

		return this.rest.get<EntityResponse<NetworkMap>>(`${this.baseUrl}/network-map`, ...params);
  }

  /**
   * Get latest device report, the Key contains latest devices at risk number (works in account level)
   */
  getLatestDeviceReport() {
    return this.rest.get<EntityResponse<DeviceReport>>(`${this.baseUrl}/report/latest`);
  }

  /**
   * Get devicesAtRisk histogram over the provided time period
   */
  getDeviceReportTimeline(streamId?: string, from?: number, to?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }

		return this.rest.get<EntityResponse<TimeSeries<DeviceReport>>>(`${this.baseUrl}/report/timeline`, ...params);
  }

  /**
   * Get device / group of devices consumption over time
   */
  getConsumptionTimeline(streamId?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], id?: string[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (id != null) { params.push(`id=${encodeURIComponent(String(id))}`); }

		return this.rest.get<EntityResponse<TimeSeriesConsumption>>(`${this.baseUrl}/consumption/timeline`, ...params);
  }

  /**
   * Get device / group of devices consumption trend: 7 days consumption compared to the average of the previous weeks
   */
  getConsumptionTrend(streamId?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], id?: string[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (id != null) { params.push(`id=${encodeURIComponent(String(id))}`); }

		return this.rest.get<ActionResponse>(`${this.baseUrl}/consumption/trend`, ...params);
  }

  /**
   * Find devices by insight id query
   */
  findByInsightContext(streamId?: string, tag?: string[], from?: number, to?: number, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<Device>>(`${this.baseUrl}/find-by-insight-context`, ...params);
  }

  /**
   * Find devices by query
   */
  findDevicesMap(streamId?: string, search?: string, type?: DeviceTypeCode[], tag?: string[], status?: DeviceStatusCode[], risk?: SeverityTypeCode[], scoreRange?: number[], sort?: string, page?: number, size?: number, mapBounds?: MapBounds) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (risk != null) { params.push(`risk=${encodeURIComponent(String(risk))}`); }
    if (scoreRange != null) { params.push(`scoreRange=${encodeURIComponent(String(scoreRange))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.put<EntityResponse<DevicesMap>>(`${this.baseUrl}/find-devices-map`, typeof mapBounds === 'object' ? JSON.stringify(mapBounds) : mapBounds, ...params);
  }

  /**
   * Get device distribution by risk filtered by query
   */
  countByRisk(streamId?: string, search?: string, from?: number, to?: number, type?: DeviceTypeCode[], tag?: string[], status?: DeviceStatusCode[], risk?: SeverityTypeCode[]) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (type != null) { params.push(`type=${encodeURIComponent(String(type))}`); }
    if (tag != null) { params.push(`tag=${encodeURIComponent(String(tag))}`); }
    if (status != null) { params.push(`status=${encodeURIComponent(String(status))}`); }
    if (risk != null) { params.push(`risk=${encodeURIComponent(String(risk))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/count/by-risk`, ...params);
  }

}
