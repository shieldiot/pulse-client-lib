
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { UsageRecord } from '../model';
import { SessionRecord } from '../model';
import { Distribution } from '../model';
import { FlowRecord } from '../model';
import { BoolTypeCode } from '../model';
import { NetworkTopologyReport } from '../model';
import { EntitiesResponse } from '../model';
import { EntityResponse } from '../model';
import { NetworkTopologyRecord } from '../model';

// UsrNetworkEndPoint network statistics related actions for the operator 
@Injectable({
  providedIn: 'root'
})
export class UsrNetworkService {

  // URL to web api
  private baseUrl = '/network';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Find usage entities by query
   */
  findUsage(streamId?: string, deviceId?: string, simId?: string, from?: number, to?: number, include?: number, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (simId != null) { params.push(`simId=${encodeURIComponent(String(simId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (include != null) { params.push(`include=${encodeURIComponent(String(include))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<UsageRecord>>(`${this.baseUrl}/usage`, ...params);
  }

  /**
   * Find session entities by query
   */
  findSession(streamId?: string, deviceId?: string, simId?: string, from?: number, to?: number, include?: number, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (simId != null) { params.push(`simId=${encodeURIComponent(String(simId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (include != null) { params.push(`include=${encodeURIComponent(String(include))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<SessionRecord>>(`${this.baseUrl}/session`, ...params);
  }

  /**
   * Find most common ports by query
   */
  getMostCommonPorts(streamId?: string, deviceId?: string, from?: number, to?: number, limit?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (limit != null) { params.push(`limit=${encodeURIComponent(String(limit))}`); }

		return this.rest.get<EntityResponse<Distribution<number>>>(`${this.baseUrl}/most-common-ports`, ...params);
  }

  /**
   * Find most common IPs by query
   */
  getMostCommonIPs(streamId?: string, deviceId?: string, from?: number, to?: number, limit?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (limit != null) { params.push(`limit=${encodeURIComponent(String(limit))}`); }

		return this.rest.get<EntityResponse<Distribution<string>>>(`${this.baseUrl}/most-common-ips`, ...params);
  }

  /**
   * Find flow data records
   */
  findTraffic(streamId?: string, deviceId?: string, from?: number, to?: number, search?: string, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (deviceId != null) { params.push(`deviceId=${encodeURIComponent(String(deviceId))}`); }
    if (from != null) { params.push(`from=${encodeURIComponent(String(from))}`); }
    if (to != null) { params.push(`to=${encodeURIComponent(String(to))}`); }
    if (search != null) { params.push(`search=${encodeURIComponent(String(search))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<FlowRecord>>(`${this.baseUrl}/traffic`, ...params);
  }

  /**
   * Get network topology report with KPIs and distributions for stream (without endpoint records)
   * Use /topology-records endpoint for paginated endpoint records
   */
  getTopologyReport(streamId?: string, dstIp?: string[], dstDns?: string[], dstPort?: number[], protocol?: string[], appProtocol?: string[], name?: string[], country?: string[], geo?: string, malicious?: BoolTypeCode, blocked?: BoolTypeCode) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (dstIp != null) { params.push(`dstIp=${encodeURIComponent(String(dstIp))}`); }
    if (dstDns != null) { params.push(`dstDns=${encodeURIComponent(String(dstDns))}`); }
    if (dstPort != null) { params.push(`dstPort=${encodeURIComponent(String(dstPort))}`); }
    if (protocol != null) { params.push(`protocol=${encodeURIComponent(String(protocol))}`); }
    if (appProtocol != null) { params.push(`appProtocol=${encodeURIComponent(String(appProtocol))}`); }
    if (name != null) { params.push(`name=${encodeURIComponent(String(name))}`); }
    if (country != null) { params.push(`country=${encodeURIComponent(String(country))}`); }
    if (geo != null) { params.push(`geo=${encodeURIComponent(String(geo))}`); }
    if (malicious != null) { params.push(`malicious=${encodeURIComponent(String(malicious))}`); }
    if (blocked != null) { params.push(`blocked=${encodeURIComponent(String(blocked))}`); }

		return this.rest.get<EntityResponse<NetworkTopologyReport>>(`${this.baseUrl}/topology-report`, ...params);
  }

  /**
   * Get network topology records for stream
   */
  getTopologyRecords(streamId?: string, dstIp?: string[], dstDns?: string[], dstPort?: number[], protocol?: string[], appProtocol?: string[], name?: string[], country?: string[], geo?: string, malicious?: BoolTypeCode, blocked?: BoolTypeCode, sort?: string, page?: number, size?: number) {
    const params = [];
    if (streamId != null) { params.push(`streamId=${encodeURIComponent(String(streamId))}`); }
    if (dstIp != null) { params.push(`dstIp=${encodeURIComponent(String(dstIp))}`); }
    if (dstDns != null) { params.push(`dstDns=${encodeURIComponent(String(dstDns))}`); }
    if (dstPort != null) { params.push(`dstPort=${encodeURIComponent(String(dstPort))}`); }
    if (protocol != null) { params.push(`protocol=${encodeURIComponent(String(protocol))}`); }
    if (appProtocol != null) { params.push(`appProtocol=${encodeURIComponent(String(appProtocol))}`); }
    if (name != null) { params.push(`name=${encodeURIComponent(String(name))}`); }
    if (country != null) { params.push(`country=${encodeURIComponent(String(country))}`); }
    if (geo != null) { params.push(`geo=${encodeURIComponent(String(geo))}`); }
    if (malicious != null) { params.push(`malicious=${encodeURIComponent(String(malicious))}`); }
    if (blocked != null) { params.push(`blocked=${encodeURIComponent(String(blocked))}`); }
    if (sort != null) { params.push(`sort=${encodeURIComponent(String(sort))}`); }
    if (page != null) { params.push(`page=${encodeURIComponent(String(page))}`); }
    if (size != null) { params.push(`size=${encodeURIComponent(String(size))}`); }

		return this.rest.get<EntitiesResponse<NetworkTopologyRecord>>(`${this.baseUrl}/topology-records`, ...params);
  }

}
