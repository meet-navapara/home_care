import { configureStore } from "@reduxjs/toolkit";
import toggleNavReducer from "../Slices/NavBarSlice";

import alertReducer from "../Slices/AlertSlice";
import profileReducer from "../Slices/ProfileSlice";
import authReducer from "../Slices/AuthSlice";
import agencyReducer from "../Slices/Agency/AgencySlice";
import agencyUserReducer from "../Slices/Agency/AgencyUserSlice";
import apiStatusReducer from "../Slices/ApiStatusSlice";
import phoneCarriersReducer from "../Slices/Setup/PhoneCarriersSlice";

import AgencyMaintainReducer from "../Slices/AgencyMaintainTab/AgencyMaintainSlice";
import TimesheetReducer from "../Slices/Admin/TimesheetMgmtSlice";
import TicketingReducer from "../Slices/Admin/TicketingSystemSlice";
import AIWorkFlowAgentReducer from "../Slices/Admin/AIWorkFlowAgentSlice";
import NotificationReducer from "../Slices/Admin/NotificationSystemSlice";
import AiReportsReducer from "../Slices/Admin/AIReportSlice";
import AIStaffingAgentReducer from "../Slices/Admin/AIStaffingAgentSlice";
import SetUpReducer from "../Slices/Admin/SetUpSlice";
import ReportsReducer from "../Slices/Reports/SMSAuditSlice";
import ITPSMTPConfigReducer from "../Slices/Setup/ITPSMTPConfigSlice";
import sessionReducer from "../Slices/SessionSlice";
import complianceAiReportReducer from "../Slices/Reports/ComplianceAiReportSlice"

export const store = configureStore({
  reducer: {
    toggleNav: toggleNavReducer,
    alert: alertReducer,
    profile: profileReducer,
    auth: authReducer,
    agency: agencyReducer,
    agencyUser: agencyUserReducer,
    apiStatus: apiStatusReducer,
    phoneCarriers: phoneCarriersReducer,
    AgencyTab: AgencyMaintainReducer,
    timesheet: TimesheetReducer,
    ticketing: TicketingReducer,
    aiWorkflowAgent: AIWorkFlowAgentReducer,
    setup: SetUpReducer,
    notification: NotificationReducer,
    reports: ReportsReducer,
    ai_reports: AiReportsReducer,
    ai_staffing_agent: AIStaffingAgentReducer,
    ITPSMTPConfig: ITPSMTPConfigReducer,
    session: sessionReducer,
    complianceAiReport: complianceAiReportReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware(), // Ensure thunk is included
});
