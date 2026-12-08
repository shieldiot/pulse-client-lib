
import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { RestUtils } from '../rest-utils';

import { UsrReportsService } from './services';
import { SupportIconService } from './services';
import { SysCheckpointsService } from './services';
import { SysIdsRulesService } from './services';
import { UsrAlertsService } from './services';
import { UsrInsightsService } from './services';
import { SysStreamsService } from './services';
import { UsrNotificationMessagesService } from './services';
import { UsrPrivateTopologyService } from './services';
import { UsrPublicTopologyService } from './services';
import { UsrUserService } from './services';
import { SupportLogoService } from './services';
import { SysAuditLogService } from './services';
import { SysConfigService } from './services';
import { SysRuleTemplatesService } from './services';
import { UsrMembersService } from './services';
import { UsrRulesService } from './services';
import { SysMembersService } from './services';
import { SysRulesService } from './services';
import { SysStatisticsService } from './services';
import { SysUsersService } from './services';
import { UsrDevicesService } from './services';
import { UsrIntegrationsService } from './services';
import { SysIntegrationsService } from './services';
import { SysAccountsService } from './services';
import { UsrAiExplainService } from './services';
import { McpToolsService } from './services';
import { SupportStreamAnalyticsConfigService } from './services';
import { SysIntegrationTemplatesService } from './services';
import { SysKeysService } from './services';
import { UsrEventsService } from './services';
import { UsrNetworkService } from './services';
import { SysInsightsService } from './services';
import { SysGroupsService } from './services';
import { UsrReportsInstanceService } from './services';
import { SysFeaturesService } from './services';

// PulseClient is the main entry point of the client library.
// Create a single global instance of PulseClient in your application and use
// Factory methods to get service endpoints
export class PulseClient {

    private restSvc: RestUtils;
    private axiosInst: AxiosInstance;

    // Constructor
    constructor(apiUrl: string, apiKey?: string, accessToken?: string) {

        // Set axios config
        let axiosRequestConfiguration: AxiosRequestConfig = {
            baseURL: apiUrl,
            responseType: 'json',
            headers: {
                'Content-Type': 'application/json',
                'X-API-KEY': apiKey,
                'X-ACCESS-TOKEN': accessToken,
            },
        };
        // Set axios instance
        this.axiosInst = axios.create(axiosRequestConfiguration);
        this.restSvc = new RestUtils(this.axiosInst);

        // initialize services
		this.UsrReportsService = new UsrReportsService(apiUrl, this.restSvc);
		this.SupportIconService = new SupportIconService(apiUrl, this.restSvc);
		this.SysCheckpointsService = new SysCheckpointsService(apiUrl, this.restSvc);
		this.SysIdsRulesService = new SysIdsRulesService(apiUrl, this.restSvc);
		this.UsrAlertsService = new UsrAlertsService(apiUrl, this.restSvc);
		this.UsrInsightsService = new UsrInsightsService(apiUrl, this.restSvc);
		this.SysStreamsService = new SysStreamsService(apiUrl, this.restSvc);
		this.UsrNotificationMessagesService = new UsrNotificationMessagesService(apiUrl, this.restSvc);
		this.UsrPrivateTopologyService = new UsrPrivateTopologyService(apiUrl, this.restSvc);
		this.UsrPublicTopologyService = new UsrPublicTopologyService(apiUrl, this.restSvc);
		this.UsrUserService = new UsrUserService(apiUrl, this.restSvc);
		this.SupportLogoService = new SupportLogoService(apiUrl, this.restSvc);
		this.SysAuditLogService = new SysAuditLogService(apiUrl, this.restSvc);
		this.SysConfigService = new SysConfigService(apiUrl, this.restSvc);
		this.SysRuleTemplatesService = new SysRuleTemplatesService(apiUrl, this.restSvc);
		this.UsrMembersService = new UsrMembersService(apiUrl, this.restSvc);
		this.UsrRulesService = new UsrRulesService(apiUrl, this.restSvc);
		this.SysMembersService = new SysMembersService(apiUrl, this.restSvc);
		this.SysRulesService = new SysRulesService(apiUrl, this.restSvc);
		this.SysStatisticsService = new SysStatisticsService(apiUrl, this.restSvc);
		this.SysUsersService = new SysUsersService(apiUrl, this.restSvc);
		this.UsrDevicesService = new UsrDevicesService(apiUrl, this.restSvc);
		this.UsrIntegrationsService = new UsrIntegrationsService(apiUrl, this.restSvc);
		this.SysIntegrationsService = new SysIntegrationsService(apiUrl, this.restSvc);
		this.SysAccountsService = new SysAccountsService(apiUrl, this.restSvc);
		this.UsrAiExplainService = new UsrAiExplainService(apiUrl, this.restSvc);
		this.McpToolsService = new McpToolsService(apiUrl, this.restSvc);
		this.SupportStreamAnalyticsConfigService = new SupportStreamAnalyticsConfigService(apiUrl, this.restSvc);
		this.SysIntegrationTemplatesService = new SysIntegrationTemplatesService(apiUrl, this.restSvc);
		this.SysKeysService = new SysKeysService(apiUrl, this.restSvc);
		this.UsrEventsService = new UsrEventsService(apiUrl, this.restSvc);
		this.UsrNetworkService = new UsrNetworkService(apiUrl, this.restSvc);
		this.SysInsightsService = new SysInsightsService(apiUrl, this.restSvc);
		this.SysGroupsService = new SysGroupsService(apiUrl, this.restSvc);
		this.UsrReportsInstanceService = new UsrReportsInstanceService(apiUrl, this.restSvc);
		this.SysFeaturesService = new SysFeaturesService(apiUrl, this.restSvc);
		
    }

	public readonly UsrReportsService: UsrReportsService;
	public readonly SupportIconService: SupportIconService;
	public readonly SysCheckpointsService: SysCheckpointsService;
	public readonly SysIdsRulesService: SysIdsRulesService;
	public readonly UsrAlertsService: UsrAlertsService;
	public readonly UsrInsightsService: UsrInsightsService;
	public readonly SysStreamsService: SysStreamsService;
	public readonly UsrNotificationMessagesService: UsrNotificationMessagesService;
	public readonly UsrPrivateTopologyService: UsrPrivateTopologyService;
	public readonly UsrPublicTopologyService: UsrPublicTopologyService;
	public readonly UsrUserService: UsrUserService;
	public readonly SupportLogoService: SupportLogoService;
	public readonly SysAuditLogService: SysAuditLogService;
	public readonly SysConfigService: SysConfigService;
	public readonly SysRuleTemplatesService: SysRuleTemplatesService;
	public readonly UsrMembersService: UsrMembersService;
	public readonly UsrRulesService: UsrRulesService;
	public readonly SysMembersService: SysMembersService;
	public readonly SysRulesService: SysRulesService;
	public readonly SysStatisticsService: SysStatisticsService;
	public readonly SysUsersService: SysUsersService;
	public readonly UsrDevicesService: UsrDevicesService;
	public readonly UsrIntegrationsService: UsrIntegrationsService;
	public readonly SysIntegrationsService: SysIntegrationsService;
	public readonly SysAccountsService: SysAccountsService;
	public readonly UsrAiExplainService: UsrAiExplainService;
	public readonly McpToolsService: McpToolsService;
	public readonly SupportStreamAnalyticsConfigService: SupportStreamAnalyticsConfigService;
	public readonly SysIntegrationTemplatesService: SysIntegrationTemplatesService;
	public readonly SysKeysService: SysKeysService;
	public readonly UsrEventsService: UsrEventsService;
	public readonly UsrNetworkService: UsrNetworkService;
	public readonly SysInsightsService: SysInsightsService;
	public readonly SysGroupsService: SysGroupsService;
	public readonly UsrReportsInstanceService: UsrReportsInstanceService;
	public readonly SysFeaturesService: SysFeaturesService;
	
}
