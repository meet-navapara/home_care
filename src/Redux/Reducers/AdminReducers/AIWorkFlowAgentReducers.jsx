import {
  GetAIWorkFlowComplianceCallConfiguration,
  GetCallConfigurationById,
  GetCallLogs,
  GetCallLogsHistory,
  GetComplianceDashboard,
  GetCreditsInfo,
  GetDashboardRecentCallActivity,
  GetDashboardUpcomingDeadlines,
  GetMessagingLogs,
  GetTotalMinutes,
} from "../../Thunks/Admin/AIWorkFlowAgentThunks";
import { createSimpleAsyncCases } from "../../Utils/ReduxHelpers";

const AIWorkFlowAgentReducers = (builder) => {
  createSimpleAsyncCases(
    builder,
    GetComplianceDashboard,
    "GetComplianceDashboard",
    "get_compliance_dashboard"
  );
  createSimpleAsyncCases(
    builder,
    GetDashboardRecentCallActivity,
    "GetDashboardRecentCallActivity",
    "get_dashboard_recent_call_activity"
  );
  createSimpleAsyncCases(
    builder,
    GetDashboardUpcomingDeadlines,
    "GetDashboardUpcomingDeadlines",
    "get_dashboard_upcoming_deadlines"
  );
  createSimpleAsyncCases(
    builder,
    GetTotalMinutes,
    "GetTotalMinutes",
    "get_total_minutes"
  );
  createSimpleAsyncCases(
    builder,
    GetAIWorkFlowComplianceCallConfiguration,
    "GetAIWorkFlowComplianceCallConfiguration",
    "get_ai_workflow_compliance_call_configuration"
  );
  createSimpleAsyncCases(
    builder,
    GetCallConfigurationById,
    "GetCallConfigurationById",
    "get_call_configuration_by_id"
  );
  createSimpleAsyncCases(builder, GetCallLogs, "GetCallLogs", "get_call_logs");
  createSimpleAsyncCases(
    builder,
    GetCallLogsHistory,
    "GetCallLogsHistory",
    "get_call_logs_history"
  );
  createSimpleAsyncCases(
    builder,
    GetMessagingLogs,
    "GetMessagingLogs",
    "get_messaging_logs"
  );
  createSimpleAsyncCases(
    builder,
    GetCreditsInfo,
    "GetCreditsInfo",
    "get_credits_info"
  );
};

export default AIWorkFlowAgentReducers;
