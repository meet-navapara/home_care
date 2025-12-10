import { del, get, post, put } from "../ApiBase";
import API_ENDPOINTS from "../ApiEndPoints";

export const GetComplianceDashboardAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.DASHBOARD
      .COMPLIANCE_DASHBOARD,
    data
  );
export const GetDashboardRecentCallActivityAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.DASHBOARD
      .DASHBOARD_RECENT_CALL_ACTIVITY,
    data
  );
export const GetDashboardUpcomingDeadlinesAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.DASHBOARD
      .DASHBOARD_UPCOMING_DEADLINES,
    data
  );
export const GetTotalMinutesAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.DASHBOARD
      .TOTAL_MINUTES,
    data
  );
export const GetAIWorkFlowComplianceCallConfigurationAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.CALLCONFIGURATION
      .GET_CALL_CONFIGURATION,
    data
  );
export const GetCallConfigurationByIdAPI = (id) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.CALLCONFIGURATION.GET_CALL_CONFIGURATION_BY_ID(
      id
    )
  );
export const UpdateCallConfigurationStatusAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.CALLCONFIGURATION
      .UPDATE_CALL_CONFIGURATION_STATUS,
    data
  );
export const UpdateCallConfigurationInfoAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.CALLCONFIGURATION
      .UPDATE_CALL_CONFIGURATION_INFO,
    data
  );
export const GetCallLogsAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.CALL_LOGS
      .GET_CALL_LOGS,
    data
  );
export const ExportCallLogsAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.CALL_LOGS
      .EXPORT_CALL_LOGS,
    data,
    {},
    "blob"
  );
export const GetCallLogsHistoryAPI = (id) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.CALL_LOGS.GET_CALL_LOGS_HISTORY(
      id
    )
  );
export const GetMessagingLogsAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.MESSAGING_LOGS
      .GET_MESSAGING_LOGS,
    data
  );
export const ExportMessagingLogsAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.COMPLIANCE_MANAGEMENT.MESSAGING_LOGS
      .EXPORT_MESSAGING_LOGS,
    data,
    {},
    "blob"
  );
export const GetCreditsInfoAPI = () =>
  get(API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.CREDITS.GET_CREDIT_INFO);
export const PostAlertSettingsAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.CREDITS.POST_ALERT_SETTINGS, data);
export const PurchaseCreditsAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.AIWORKFLOWAGENT.CREDITS.PURCHASE_CREDITS, data);
