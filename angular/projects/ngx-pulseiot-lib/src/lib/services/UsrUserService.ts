
import { Injectable, Inject } from '@angular/core';
import { RestUtils } from '../../rest-utils';
import { APP_CONFIG, AppConfig } from '../../config';

import { UserMemberships } from '../model';
import { ConfigParam } from '../model';
import { EntityResponse } from '../model';
import { Image } from '../model';
import { ActionResponse } from '../model';
import { LoginParams } from '../model';
import { User } from '../model';
import { AccountDTO } from '../model';
import { EntitiesResponse } from '../model';
import { Feature } from '../model';
import { Stream } from '../model';

// UsrUserEndPoint Services for user registration and login 
@Injectable({
  providedIn: 'root'
})
export class UsrUserService {

  // URL to web api
  private baseUrl = '/user';

  // Class constructor
  constructor(@Inject(APP_CONFIG) private config: AppConfig, private rest: RestUtils) {
    this.baseUrl = this.config.api + this.baseUrl;
  }

  /**
   * Authorize user, verify user against account
   * The response includes access token valid for 20 minutes. The client side should renew the token before expiration using refresh-token method
   */
  authorize(body?: LoginParams) {
    return this.rest.post<EntityResponse<User>>(`${this.baseUrl}/authorize`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Refresh token (set new expiration time) and associate with new account if required
   * The response includes the newly refreshed token both in the HTTP header and the new account details
   */
  setAccount(id?: string) {
    return this.rest.post<EntityResponse<AccountDTO>>(`${this.baseUrl}/set-account/${id}`, '');
  }

  /**
   * Get user's current account details
   */
  getAccount() {
    return this.rest.get<EntityResponse<AccountDTO>>(`${this.baseUrl}/get-account`);
  }

  /**
   * Get user's current account logo
   */
  getAccountLogo() {
    return this.rest.get<EntityResponse<Image>>(`${this.baseUrl}/get-account-logo`);
  }

  /**
   * Get user's current account features
   */
  getAccountFeatures() {
    return this.rest.get<EntitiesResponse<Feature>>(`${this.baseUrl}/get-account-features`);
  }

  /**
   * Get list of account streams accessible by the user
   */
  getAccountStreams() {
    return this.rest.get<EntitiesResponse<Stream>>(`${this.baseUrl}/get-account-streams`);
  }

  /**
   * Get all the user memberships (all accounts that the current user has access to)
   */
  memberships() {
    return this.rest.get<EntityResponse<UserMemberships>>(`${this.baseUrl}/memberships`);
  }

  /**
   * Save user's never show again guides
   */
  setNeverShowAgainGuides(guides?: string) {
    return this.rest.patch<ActionResponse>(`${this.baseUrl}/never-show-guides/${guides}`, '');
  }

  /**
   * Save user's avatar
   */
  saveAvatar(body?: Image) {
    return this.rest.patch<ActionResponse>(`${this.baseUrl}/avatar`, typeof body === 'object' ? JSON.stringify(body) : body);
  }

  /**
   * Get user's avatar
   */
  getAvatar() {
    return this.rest.get<EntityResponse<Image>>(`${this.baseUrl}/avatar`);
  }

  /**
   * Get arbitrary image
   */
  getImage(id?: string) {
    return this.rest.get<EntityResponse<Image>>(`${this.baseUrl}/images/${id}`);
  }

  /**
   * Get arbitrary image as stream
   */
  getImageStream(id?: string) {
    return this.rest.download(`export`,`${this.baseUrl}/image-bytes/${id}`);
  }

  /**
   * Get personal access token
   */
  getAccessToken() {
    return this.rest.get<ActionResponse>(`${this.baseUrl}/access-token`);
  }

  /**
   * Ask for premium request
   */
  premiumRequest(featureCode?: string) {
    const params = [];
    if (featureCode != null) { params.push(`featureCode=${encodeURIComponent(String(featureCode))}`); }

		return this.rest.get<ActionResponse>(`${this.baseUrl}/premium-request`, ...params);
  }

  /**
   * Get system configuration parameters
   */
  getSysConfig() {
    return this.rest.get<EntitiesResponse<ConfigParam>>(`${this.baseUrl}/get-sys-config`);
  }

}
