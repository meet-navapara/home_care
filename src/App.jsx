// // ReviewNotes:-P2- remove unused imports
// // ReviewNotes:-P1- remove all commented code and unuse file

// ReviewNotes Done:-P0- Check and fix duplicate APIs call for examples:- Reasons, Profile

// ReviewNotes:-P2- Clarify Why isComingSoon Variable treated as access denied
// ReviewNotes:-P1- Add Form Validation from Client Side
// ReviewNotes:-P1- Add Sorting Order in Dropdown Display values

import React, { useEffect } from "react";
import {
  matchPath,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import * as AOS from "aos";
import "aos/dist/aos.css";
// import "react-form-builder2/dist/app.css";
import "./assets/css/fonts.css";

// import "bootstrap/dist/css/bootstrap.min.css";

import HomeCareHeader from "./Partials/HomeCareHeader/Header.jsx";
import HomeCareFooter from "./Partials/HomeCareFooter/Footer.jsx";
import Dashboard from "./HomeCareSystem/Components/Dashboard/Dashboard.jsx";
import AgencyMaintenance from "./HomeCareSystem/Components/AgencyMaintenance/AgencyMaintenanceListing/AgencyMaintenance.jsx";
import APIReports from "./HomeCareSystem/Components/Reports/APiReports/APIReports.jsx";
import PhoneCarrier from "./HomeCareSystem/Components/SetUp/PhoneCarrier/PhoneCarrier.jsx";
import AddAgency from "./HomeCareSystem/Components/AgencyMaintenance/AddAgency/AddAgency.jsx";
import Login from "./Login/Login.jsx";
import EditAgency from "./HomeCareSystem/Components/AgencyMaintenance/EditAgency/EditAgency.jsx";
import AgencyUser from "./HomeCareSystem/Components/AgencyMaintenance/AgencyUser/AgencyUser.jsx";
import AddAgencyUser from "./HomeCareSystem/Components/AgencyMaintenance/AgencyUser/AddAgencyUser/AddAgencyUser.jsx";
import EditAgencyUser from "./HomeCareSystem/Components/AgencyMaintenance/AgencyUser/EditAgencyUser/EditAgencyUser.jsx";

///////Admin//////
import AdminDashboard from "./HomeCareAdmin/Components/AdminDashboard/AdminDashboard.jsx";
import Setup from "./HomeCareAdmin/Pages/Setup/Setup.jsx";
import UserMaintenence from "./HomeCareAdmin/Pages/UserMaintinance/UserMaintenance.jsx";
import AddForm from "./HomeCareAdmin/Pages/Setup/AddForm.jsx";
import AiCallSentiment from "./HomeCareAdmin/Pages/AiCallSentiment/AiCallSentiment.jsx";
import OnlineFormData from "./HomeCareAdmin/Pages/OnlineFormData/OnlineFormData.jsx";
import VisitVerification from "./HomeCareAdmin/Pages/VisitVerifications/VisitVerification.jsx";
import IncidentTrackingDashboard from "./HomeCareAdmin/Pages/IncidentTracking/IncidentTrackingDashboard.jsx";
import CaregiverAvailabilityWorkPoolDashboard from "./HomeCareAdmin/Pages/CaregiverAvailabilityWorkPool/CaregiverAvailabilityWorkPoolDashboard.jsx";
import TimesheetDashboard from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetDashboard/TimesheetDashboard.jsx";
import TimesheetManagementDigitalSystem from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetDigitalSystem/TimesheetDigitalSystem.jsx";
import TimesheetManagementView from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetView/TimesheetManagementView.jsx";
// import AiWorkflowAgent from "./HomeCareAdmin/Pages/AiWorkflowAgent/AiWorkflowAgent.jsx";
import ReportAnalysis from "./HomeCareAdmin/Pages/ReportAnalysis/ReportAnalysis.jsx";
import TimesheetReason from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetReason/TimesheetReason.jsx";
import TimesheetManagementAutojobs from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetAutoJobs/TimesheetAutojobs.jsx";
import TimesheetManagementCustomization from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetCustomization/TimesheetCustomization.jsx";
import ReportCategory from "./HomeCareAdmin/Pages/ReportAnalysis/ReportCategory.jsx";
import VisitVerificationPreview from "./HomeCareAdmin/Pages/VisitVerifications/VisitVerificationPreview.jsx";
import AiCallSentimentCalls from "./HomeCareAdmin/Pages/AiCallSentiment/AiCallSentimentCalls.jsx";
import OnlineFormDataView from "./HomeCareAdmin/Pages/OnlineFormData/OnlineFormDataView.jsx";
import CaregiverRewardSystemPatients from "./HomeCareAdmin/Pages/CaregiverRewardSystem/CaregiverRewardSystemPatients.jsx";
import CaregiverRewardSystemPrize from "./HomeCareAdmin/Pages/CaregiverRewardSystem/CaregiverRewardSystemPrize.jsx";
import CaregiverRewardSystemNotification from "./HomeCareAdmin/Pages/CaregiverRewardSystem/CaregiverRewardSystemNotification.jsx";
import CaregiverRewardSystemPoints from "./HomeCareAdmin/Pages/CaregiverRewardSystem/CaregiverRewardSystemPoints.jsx";
import CaregiverRewardSystemSetup from "./HomeCareAdmin/Pages/CaregiverRewardSystem/CaregiverRewardSystemSetup.jsx";
import CaregiverRewardSystemRefSetup from "./HomeCareAdmin/Pages/CaregiverRewardSystem/CaregiverRewardSystemRefSetup.jsx";
import CaregiverRewardSystemReferrels from "./HomeCareAdmin/Pages/CaregiverRewardSystem/CaregiverRewardSystemReferrels.jsx";
import CaregiverRewardSystemDashboard from "./HomeCareAdmin/Pages/CaregiverRewardSystem/CaregiverRewardSystemDashboard.jsx";
import IncidentTrackingTracking from "./HomeCareAdmin/Pages/IncidentTracking/IncidentTrackingTracking.jsx";
import IncidenetTrackingSetup from "./HomeCareAdmin/Pages/IncidentTracking/IncidenetTrackingSetup.jsx";
import CaregiverAvailabilityWorkPoolBlast from "./HomeCareAdmin/Pages/CaregiverAvailabilityWorkPool/CaregiverAvailabilityWorkPoolBlast.jsx";

import ReportAnalysesView from "./HomeCareAdmin/Pages/ReportAnalysis/ReportAnalysesView.jsx";

import TicketSystem from "./HomeCareAdmin/Pages/TicketSystem/Dashboard/TicketSystem.jsx";
import Tickets from "./HomeCareAdmin/Pages/TicketSystem/Tickets/Tickets.jsx";
import MyTickets from "./HomeCareAdmin/Pages/TicketSystem/MyTickets/MyTickets.jsx";
import IncomingTicketEmails from "./HomeCareAdmin/Pages/TicketSystem/IncomingTicketEmails/IncomingTicketEmails.jsx";
import User from "./HomeCareAdmin/Pages/TicketSystem/User/User.jsx";
import UserAddUser from "./HomeCareAdmin/Pages/TicketSystem/User/UserAddUser.jsx";
import TicketsByUser from "./HomeCareAdmin/Pages/TicketSystem/Reports/TicketsByUser.jsx";
import TicketsByCategory from "./HomeCareAdmin/Pages/TicketSystem/Reports/TicketsByCategory.jsx";
import Categories from "./HomeCareAdmin/Pages/TicketSystem/SetUp/Categories/Categories.jsx";
import AddNewCategory from "./HomeCareAdmin/Pages/TicketSystem/SetUp/Categories/AddNewCategory.jsx";
import NotificationSystemDashboard from "./HomeCareAdmin/Pages/NotificationSystem/Dashboard/NotificationSystemDashboard.jsx";
import Chat from "./HomeCareAdmin/Pages/NotificationSystem/Chat/Chat.jsx";
import CaregiverSms from "./HomeCareAdmin/Pages/NotificationSystem/CaregiverSMSBlast/CaregiverSms.jsx";
import CaregiverEmail from "./HomeCareAdmin/Pages/NotificationSystem/CaregiverEmailBlast/CaregiverEmail.jsx";
import ComplianceSmsBlast from "./HomeCareAdmin/Pages/NotificationSystem/ComplianceSmsBlast/ComplianceSmsBlast.jsx";
import OldTimesheetSms from "./HomeCareAdmin/Pages/NotificationSystem/OldTimesheetSms/OldTimesheetSms.jsx";
import PatientSmsBlast from "./HomeCareAdmin/Pages/NotificationSystem/PatientsSmsBlast/PatientSmsBlast.jsx";
import Templates from "./HomeCareAdmin/Pages/NotificationSystem/Templates/Templates.jsx";
import Queues from "./HomeCareAdmin/Pages/NotificationSystem/Queues/Queues.jsx";
import SurveySystemDashboard from "./HomeCareAdmin/Pages/SurveySystem/Dashboard/SurveySystemDashboard.jsx";
import PendingPatientSurvey from "./HomeCareAdmin/Pages/SurveySystem/PendingPatientSurvey/PendingPatientSurvey.jsx";
import CaregiverSurvey from "./HomeCareAdmin/Pages/SurveySystem/PendingCaregiverSurvey/CaregiverSurvey.jsx";
import Patients from "./HomeCareAdmin/Pages/SurveySystem/Patients/Patients.jsx";
import Caregivers from "./HomeCareAdmin/Pages/SurveySystem/Caregivers/Caregivers.jsx";
import Reports from "./HomeCareAdmin/Pages/SurveySystem/Reports/Reports.jsx";
import SurveySystemSetup from "./HomeCareAdmin/Pages/SurveySystem/SurveySystemSetup/SurveySystemSetup.jsx.jsx";
import ComplianceManagementDashboard from "./HomeCareAdmin/Pages/ComplianceManagement/Dashboard/ComplianceManagementDashboard.jsx";
import ComplianceOverview from "./HomeCareAdmin/Pages/ComplianceManagement/ComlianceOverview/ComplianceOverview.jsx";
import ComplianceManagementSetup from "./HomeCareAdmin/Pages/ComplianceManagement/ComplianceManagementSetup/ComplianceManagementSetup.jsx";
import MultiLingualDashboard from "./HomeCareAdmin/Pages/MultiLingualCallBlast/Dashboard/MultiLingualDashboard.jsx";
import MultiLingualBlasts from "./HomeCareAdmin/Pages/MultiLingualCallBlast/Blasts/MultiLingualBlastsListing/MultiLingualBlasts.jsx";
import PtoSystemDashboard from "./HomeCareAdmin/Pages/PtoSystem/Dashboard/PtoSystemDashboard.jsx";
import CaregiverPto from "./HomeCareAdmin/Pages/PtoSystem/CaregiverPto/CaregiverPto.jsx";
import OfficeStaffPto from "./HomeCareAdmin/Pages/PtoSystem/OfficeStaffPto/OfficeStaffPto.jsx";
import PtoSystemSetup from "./HomeCareAdmin/Pages/PtoSystem/PtoSystemSetup/PtoSystemSetup.jsx";
import RecruitingOnboardingDashboard from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Dashboard/RecruitingOnboardingSystemDashboard.jsx";
import QRCampaignManagement from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Management/QRCampaignManagement/QRCampaignManagement.jsx";
import RecruitingManagement from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Management/RecruitingManagement/RecruitingManagement.jsx";
import OnboardingManagement from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Management/OnboardingManagement/OnboardingManagement.jsx";
import TrainingManagement from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Management/TrainingManagement/TrainingManagement.jsx";
import HRApproval from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/HRApproval/HRApproval.jsx";
import RecruitingOnboardingChat from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Chat/RecruitingOnboardingChat.jsx";
import DocumentRecieved from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/DocumentRecieved/DocumentRecieved.jsx";
import StageReports from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Reports/StageReports/StageReports.jsx";
import LeadReports from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Reports/LeadReports/LeadReports.jsx";
import OtherReports from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Reports/OtherReports/OtherReports.jsx";
import RecruitingOnboardingSet1 from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Setup/RecruitingOnboardingSet1/RecruitingOnboardingSet1.jsx";
import RecruitingOnboardingSet2 from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Setup/RecruitingOnboardingSet2/RecruitingOnboardingSet2.jsx";
import RecruitingOnboardingSet3 from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Setup/RecruitingOnboardingSet3/RecruitingOnboardingSet3.jsx";
import RecruitingOnboardingSet4 from "./HomeCareAdmin/Pages/RecruitingOnboardingSystem/Setup/RecruitingOnboardingSet4/RecruitingOnboardingSet4.jsx";
import ProtectedRoute from "./ProtectedRoutes/ProtectedRoutes.jsx";
import AddTicket from "./HomeCareAdmin/Pages/TicketSystem/Tickets/AddTicket.jsx";
import ForgetPassword from "./ForgetPassword/ForgetPassword.jsx";

import PageNotFound from "./Utility/PageNotFound/PageNotFound.jsx";
import { useDispatch, useSelector } from "react-redux";
import SideNav from "./SideNav/SideNav.jsx";
import PagesTabs from "./HomeCareAdmin/PagesTabs.jsx";
import Alerts from "./Utility/Alert/Alerts.jsx";
import { hide } from "./Redux/Slices/AlertSlice.jsx";
import TicketView from "./HomeCareAdmin/Pages/TicketSystem/Tickets/TicketView.jsx";
import EditTicket from "./HomeCareAdmin/Pages/TicketSystem/Tickets/EditTicket.jsx";
import PDFViewer from "./HomeCareAdmin/Pages/TimesheetManagement/PDFViewer.jsx";
import SMSAudit from "./HomeCareSystem/Components/Reports/SMSAudit/SMSAudit.jsx";
import TicketPrint from "./HomeCareAdmin/Pages/TicketSystem/Tickets/TicketPrint.jsx";
import ITPSMTPConfig from "./HomeCareSystem/Components/SetUp/ITPSMTPConfig/ITPSMTPConfig.jsx";
import ComingSoon from "./ComingSoon.jsx";
import AiCallSentimentSetUp from "./HomeCareAdmin/Pages/AiCallSentiment/AiCallSentimentSetUp.jsx";
import GroupTimesheet from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetView/GroupTimesheet.jsx";
import GroupVisit from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetView/GroupVisit.jsx";
import SingleVisit from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetView/SingleVisit.jsx";
import AccessTimesheetView from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetView/AccessTimesheetView.jsx";
import MailConfig from "./HomeCareAdmin/Pages/TicketSystem/SetUp/MailConfig/MailConfig.jsx";
import ResetPassword from "./ResetPassword/ResetPassword.jsx";
import InserviceSystemDashboard from "./HomeCareAdmin/Pages/InserviceSystem/Dashboard/InserviceSystemDashboard.jsx";
import Inservices from "./HomeCareAdmin/Pages/InserviceSystem/Inservices/Inservices.jsx";

import BundleStatus from "./HomeCareAdmin/Pages/InserviceSystem/Reports/BundleStatus/BundleStatus.jsx";
import VideoComplete from "./HomeCareAdmin/Pages/InserviceSystem/Reports/VideoComplete/VideoComplete.jsx";
import InserviceCaregivers from "./HomeCareAdmin/Pages/InserviceSystem/InserviceCaregivers/InserviceCaregivers.jsx";
import InserviceCaregiverView from "./HomeCareAdmin/Pages/InserviceSystem/InserviceCaregivers/InserviceCaregiverView.jsx";
import InserviceVideo from "./HomeCareAdmin/Pages/InserviceSystem/InserviceSetup/Videos/InserviceVideo.jsx";
import InserviceAddVideo from "./HomeCareAdmin/Pages/InserviceSystem/InserviceSetup/Videos/InserviceAddVideo.jsx";
import InserviceEditVideo from "./HomeCareAdmin/Pages/InserviceSystem/InserviceSetup/Videos/InserviceEditVideo.jsx";
import Manual from "./HomeCareAdmin/Pages/InserviceSystem/HHAExports/Manual.jsx";
import HHaTopics from "./HomeCareAdmin/Pages/InserviceSystem/Setting/HHATopics/HHaTopics.jsx";
import PayCode from "./HomeCareAdmin/Pages/InserviceSystem/Setting/PayCode/PayCode.jsx";
import Bundle from "./HomeCareAdmin/Pages/InserviceSystem/InserviceSetup/Bundles/Bundle.jsx";
import AddBundle from "./HomeCareAdmin/Pages/InserviceSystem/InserviceSetup/Bundles/AddBundle.jsx";
import EditBundle from "./HomeCareAdmin/Pages/InserviceSystem/InserviceSetup/Bundles/EditBundle.jsx";
import TicketPDF from "./HomeCareAdmin/Pages/TicketSystem/Tickets/TicketPDF.jsx";
import SecureMessage from "./HomeCareAdmin/Pages/NotificationSystem/Chat/SecureMessage.jsx";
import TimesheetSecureMessage from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetDigitalSystem/TimesheetChat/TimesheetSecureMessage.jsx";
import GlobalTooltip from "./Utility/Tooltip/GlobalTooltip.jsx";
import LogSecureMessage from "./HomeCareAdmin/Pages/NotificationSystem/CaregiverSMSBlast/LogSecureMessage.jsx";
import NotificationCategories from "./HomeCareAdmin/Pages/NotificationSystem/Categories/NotificationCategories.jsx";
import CaregiverSmsView from "./HomeCareAdmin/Pages/NotificationSystem/CaregiverSMSBlast/CaregiverSmsView.jsx";
import AddCaregiverSMSBlast from "./HomeCareAdmin/Pages/NotificationSystem/CaregiverSMSBlast/AddCaregiverSMSBlast.jsx";
import AddNotificationCategory from "./HomeCareAdmin/Pages/NotificationSystem/Categories/AddNotificationCategory.jsx";
// add new pages
// import AiWorkFlowAgentAddSetup from "./HomeCareAdmin/Pages/AiWorkflowAgent/Setup/AiWorkFlowAgentAddSetup.jsx";
// import AiWorkFlowAgentEditSetup from "./HomeCareAdmin/Pages/AiWorkflowAgent/Setup/AiWorkFlowAgentEditSetup.jsx";
// import AiWorkflowAgentViewDashboard from "./HomeCareAdmin/Pages/AiWorkflowAgent/Dashboard/AiWorkflowAgentViewDashboard.jsx";
// import AiWorkflowAgentLogs from "./HomeCareAdmin/Pages/AiWorkflowAgent/Dashboard/AiWorkflowAgentLogs.jsx";

import MultiLingualEditBlasts from "./HomeCareAdmin/Pages/MultiLingualCallBlast/Blasts/MultiLingualEditBlasts/MultiLingualEditBlasts.jsx";
import MultiLingualAddBlasts from "./HomeCareAdmin/Pages/MultiLingualCallBlast/Blasts/MultiLingualAddBlasts/MultiLingualAddBlasts.jsx";
import MultiLingualViewBlasts from "./HomeCareAdmin/Pages/MultiLingualCallBlast/Blasts/MultiLingualViewBlasts/MultiLingualViewBlasts.jsx";
import Profile from "./Profile/Profile.jsx";
import ChatImgDownload from "./HomeCareAdmin/Pages/NotificationSystem/Chat/ChatImgDownload.jsx";
// import AiWorkFlowAgentCalls from "./HomeCareAdmin/Pages/AiWorkflowAgent/Setup/AiWorkFlowAgentCalls.jsx";
import MockupsComplianceAgent from "./Mockups/AiWorkflowAgentMockups/ComplianceAgent/ComplianceAgent.jsx";
import MockupsAiWorkFlowAgentCredits from "./Mockups/AiWorkflowAgentMockups/Credits/AiWorkFlowAgentCredits.jsx";

import ComplianceAgent from "./HomeCareAdmin/Pages/AiWorkflowAgent/ComplianceAgent/ComplianceAgent.jsx";
import AiWorkFlowAgentCredits from "./HomeCareAdmin/Pages/AiWorkflowAgent/Setup/AiWorkFlowAgentCredits.jsx";
import AIReportMockups from "./Mockups/AIReportMockups/AIReportMockups.jsx";
import InserviceAgent from "./Mockups/AiWorkflowAgentMockups/InserviceAgent/InserviceAgent.jsx";
import AttendanceAgent from "./Mockups/AiWorkflowAgentMockups/AttendanceAgent/AttendanceAgent.jsx";
import AppWrapper from "./AppWrapper.jsx";
import SelfManagement from "./Mockups/SelfManagement/SelfManagement.jsx";
import InterestedCaregivers from "./Mockups/SelfManagement/InterestedCaregivers/InterestedCaregivers.jsx";
import TimesheetNoteTemplates from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetNoteTemplates/TimesheetNoteTemplates.jsx";
import ComplianceAIReport from "./HomeCareSystem/Components/Reports/ComplianceAIReport/ComplianceAIReport.jsx";

import TimesheetChatTemplates from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetChatTemplates/TimesheetChatTemplates.jsx";
import AIReports from "./HomeCareAdmin/Pages/AiReport/AIReport.jsx";
import TimesheetRequestEditTemplates from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetRequestEditTemplates/TimesheetRequestEditTemplates.jsx";
import TimesheetRejectTemplates from "./HomeCareAdmin/Pages/TimesheetManagement/TimesheetRejectTemplates/TimesheetRejectTemplates.jsx";
import AIStaffingAgent from "./HomeCareAdmin/Pages/AIStaffingAgent/AIStaffingAgent.jsx";
import ShiftAssignmentRequest from "./HomeCareAdmin/Pages/AIStaffingAgent/ShiftAssignmentRequest.jsx";
import CaregiverConfirmation from "./HomeCareAdmin/Pages/AIStaffingAgent/CaregiverConfirmation.jsx";
import AiStaffingSecureMessage from "./HomeCareAdmin/Pages/AIStaffingAgent/AiStaffingSecureMessage.jsx";
import AiComplianceDashboard from "./Mockups/AIComplianceAutomation/Dashboard.jsx";
import InvinaDashboard from "./Mockups/Invina/Dashboard/Dashboard.jsx";
import InvinaPatientsDashboard from "./Mockups/Invina/Patients/PatientsDashboard.jsx";
import ClockReminder from "./Mockups/ClockReminder/ClockReminder.jsx";
import MockupPagesTabs from "./Mockups/MockupPagesTabs.jsx";
import AddPatients from "./Mockups/Invina/Patients/AddPatients.jsx";
import InvinaUserMaintenace from "./Mockups/Invina/UserMaintenace/UserMaintenace.jsx";
import InvinaReports from "./Mockups/Invina/Reports/Reports.jsx";
import InvinaSetup from "./Mockups/Invina/Setup/Setup.jsx";
import ClockReminderSetting from "./Mockups/ClockReminder/ClockReminderSetting.jsx";
import AIComplianceSetting from "./Mockups/AIComplianceAutomation/AIComplianceSetting.jsx";
import Referrals from "./Mockups/Invina/Referrals/Referrals.jsx";
import AddReferralsForm from "./Mockups/Invina/Referrals/AddReferralsForm.jsx";
import InvinaAddUserMaintenance from "./Mockups/Invina/UserMaintenace/AddUserMaintenance.jsx";
import ViewReferralsForm from "./Mockups/Invina/Referrals/ViewReferralsForm.jsx";
import ViewPatients from "./Mockups/Invina/Patients/ViewPatients.jsx";
import AIComplianceAutomation from "./Mockups/AIComplianceAutomation/AIComplianceAutomation.jsx";
import EditPatients from "./Mockups/Invina/Patients/EditPatients.jsx";

function App() {
  // ReviewNotes:-P1- Utilize Redux cache to persist API responses.
  // ReviewNotes:-P1- Invalidate the cache when the user logs out.

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ifShowAlert = useSelector((state) => state.alert);

  // ReviewNotes Done:- Move this in Constant

  let userPermission = useSelector((state) => state.auth.user_permission);

  // ReviewNotes:-P1- authToken Expire handling, Show Popup and logout after Expiry
  // ReviewNotes:-P2- Introduce concept of Refresh Token
  // ReviewNotes:-P2- Show band on top in Header
  let authToken = JSON.parse(localStorage.getItem("authToken"));
  // ReviewNotes:-P2- Destructuring authToken into access_token and role
  let role = authToken?.role;
  const getRoutesBySystemNames = (systemNames) => {
    return systemNames.flatMap((systemName) => {
      const matchedRoutes = componentMapping.find(
        (item) => Object.keys(item) == systemName
      );

      return matchedRoutes ? matchedRoutes?.[systemName] : [];
    });
  };

  const parentUrl = location.pathname.split("/")[2];

  function findIsComingSoonBySlug(permissionArray, slugToFind) {
    for (const item of permissionArray) {
      if (item.Slug === slugToFind) {
        return item.isComingSoon;
      }
      if (item.children && item.children.length > 0) {
        const found = findIsComingSoonBySlug(item.children, slugToFind);
        if (found !== undefined) return found;
      }
    }
    return undefined;
  }

  const isParentComingSoon = findIsComingSoonBySlug(userPermission, parentUrl);

  const isComingSoon = isParentComingSoon;

  // Mapping Slug to Components
  const componentMapping = [
    // timesheet management

    {
      "timesheet.management.dashboard": [
        {
          path: "/admin/timesheet-management/dashboard",
          element: <TimesheetDashboard />,
        },
      ],
    },
    {
      "timesheet.management.index": [
        {
          path: "/admin/timesheet-management/digital-timesheet-system",
          element: <TimesheetManagementDigitalSystem />,
        },
      ],
    },
    {
      "timesheet.management.setup.reason": [
        {
          path: "/admin/timesheet-management/reason",
          element: <TimesheetReason />,
        },
      ],
    },
    {
      "timesheet.management.setup.autojobs": [
        {
          path: "/admin/timesheet-management/autojobs",
          element: <TimesheetManagementAutojobs />,
        },
      ],
    },
    {
      "timesheet.management.setup.customization": [
        {
          path: "/admin/timesheet-management/customization",
          element: <TimesheetManagementCustomization />,
        },
      ],
    },
    {
      "timesheet.management.setup.note-templates": [
        {
          path: "/admin/timesheet-management/note-templates",
          element: <TimesheetNoteTemplates />,
        },
      ],
    },
    {
      "timesheet.management.setup.chat-templates": [
        {
          path: "/admin/timesheet-management/chat-templates",
          element: <TimesheetChatTemplates />,
        },
      ],
    },
    {
      "timesheet.management.setup.request-edit-templates": [
        {
          path: "/admin/timesheet-management/request-edit-templates",
          element: <TimesheetRequestEditTemplates />,
        },
      ],
    },
    {
      "timesheet.management.setup.reject-timesheet-templates": [
        {
          path: "/admin/timesheet-management/reject-timesheet-templates",
          element: <TimesheetRejectTemplates />,
        },
      ],
    },
    // timesheet management

    // ai workflow agent start

    // {
    //   "aiWorkflowAgent.dashboard": [
    //     {
    //       path: "/admin/ai-workflow-agent/dashboard",
    //       element: <AiWorkflowAgent />,
    //     },
    //     {
    //       path: "/admin/ai-workflow-agent/dashboard/view-dashboard",
    //       element: <AiWorkflowAgentViewDashboard />,
    //     },
    //     {
    //       path: "/admin/ai-workflow-agent/logs",
    //       element: <AiWorkflowAgentLogs />,
    //     },
    //   ],
    // },
    // {
    //   "aiWorkflowAgent.setup": [
    //     {
    //       path: "/admin/ai-workflow-agent/setup",
    //       element: <AiWorkFlowAgentCalls />,
    //     },
    //     {
    //       path: "/admin/ai-workflow-agent/setup/add",
    //       element: <AiWorkFlowAgentAddSetup />,
    //     },
    //     {
    //       path: "/admin/ai-workflow-agent/setup/edit",
    //       element: <AiWorkFlowAgentEditSetup />,
    //     },
    //   ],
    // },

    {
      "aiworkflowagent.compliance.agent": [
        {
          path: "/admin/ai-workflow-agent/compliance-agent",
          element: <ComplianceAgent />,
        },
      ],
    },
    {
      "ai.credits": [
        {
          path: "/admin/credits",
          element: <AiWorkFlowAgentCredits />,
        },
      ],
    },

    {
      "aiWorkflowAgent.compliance.agent": [
        {
          path: "/admin/mockups/compliance-agent",
          element: <ComplianceAgent />,
        },
      ],
    },
    {
      "aiWorkflowAgent.credits": [
        {
          path: "/admin/mockups/credits",
          element: <AiWorkFlowAgentCredits />,
        },
      ],
    },
    // ai workflow agent end

    // caregiver availability work pool start
    {
      "caregiverAvailabilityWorkPool.dashboard": [
        {
          path: "/admin/caregiver-availability-work-pool/dashboard",
          element: <CaregiverAvailabilityWorkPoolDashboard />,
        },
      ],
    },
    {
      "caregiverAvailabilityWorkPool.blasts": [
        {
          path: "/admin/caregiver-availability-work-pool/blasts",
          element: <CaregiverAvailabilityWorkPoolBlast />,
        },
      ],
    },
    {
      "caregiverAvailabilityWorkPool.setup": [
        {
          path: "/admin/caregiver-availability-work-pool/setup",
          element: <CaregiverAvailabilityWorkPoolDashboard />,
        },
      ],
    },

    // caregiver availability work pool end

    // incident tracking start
    {
      "incidentTracking.dashboard": [
        {
          path: "/admin/incident-tracking/dashboard",
          element: <IncidentTrackingDashboard />,
        },
      ],
    },
    {
      "incidentTracking.incidentTracking": [
        {
          path: "/admin/incident-tracking/incident-tracking",
          element: <IncidentTrackingTracking />,
        },
      ],
    },

    {
      "incidentTracking.setup": [
        {
          path: "/admin/incident-tracking/setup",
          element: <IncidenetTrackingSetup />,
        },
      ],
    },

    // incident tracking end

    //  online form data start
    {
      "form.datacollector": [
        {
          path: "/admin/online-form-data-collector",
          element: <OnlineFormData />,
        },

        {
          path: "/admin/online-form-data-collector/view",
          element: <OnlineFormDataView />,
        },
      ],
    },

    //  online form data end

    // aicall sentiment start
    {
      "aiCallSentimentAnalyzer.dashboard": [
        {
          path: "/admin/ai-call-sentiment-analyzer/dashboard",
          element: <AiCallSentiment />,
        },
      ],
    },
    {
      "aiCallSentimentAnalyzer.calls": [
        {
          path: "/admin/ai-call-sentiment-analyzer/calls",
          element: <AiCallSentimentCalls />,
        },
      ],
    },
    {
      "aiCallSentimentAnalyzer.setup": [
        {
          path: "/admin/ai-call-sentiment-analyzer/setup",
          element: <AiCallSentimentSetUp />,
        },
      ],
    },

    // aicall sentiment

    // visit verification start
    {
      "aileadprospector.system": [
        {
          path: "/admin/ai-lead-prospector",
          element: <VisitVerification />,
        },
      ],
    },
    {
      "visit.verifications": [
        {
          path: "/admin/visit-verifications",
          element: <VisitVerification />,
        },

        {
          path: "/admin/visit-verifications/preview",
          element: <VisitVerificationPreview />,
        },
      ],
    },
    // visit verification end

    // report analyses start
    {
      "reports.aianalysis": [
        {
          path: "/admin/reports-ai-analysis",
          element: <ReportAnalysis />,
        },

        {
          path: "/admin/reports-ai-analysis/view",
          element: <ReportAnalysesView />,
        },

        {
          path: "/admin/reports-ai-analysis/reports-category",
          element: <ReportCategory />,
        },
      ],
    },
    // report analyses end

    // user maintenence start
    {
      "user.maintenance": [
        {
          path: "/admin/user-maintenance",
          element: <UserMaintenence />,
        },

        {
          path: "/admin/user-maintenance/add",
          element: <AddAgencyUser />,
        },
        {
          path: "/admin/user-maintenance/edit/:id",
          element: <EditAgencyUser />,
        },
      ],
    },
    // user maintenence end

    // setup start
    {
      "setup.system": [
        {
          path: "/admin/setup",
          element: <Setup />,
        },

        {
          path: "/admin/setup/add-form",
          element: <AddForm />,
        },
      ],
    },
    // setup end

    // caregiver Reward system start

    {
      "caregiverRewardsSystem.dashboard": [
        {
          path: "/admin/caregiver-rewards-system/dashboard",
          element: <CaregiverRewardSystemDashboard />,
        },
      ],
    },

    {
      "caregiverRewardsSystem.referralsCaregivers": [
        {
          path: "/admin/caregiver-rewards-system/referrals-caregivers",
          element: <CaregiverRewardSystemReferrels />,
        },
      ],
    },

    {
      "caregiverRewardsSystem.referralsPatients": [
        {
          path: "/admin/caregiver-rewards-system/referrals-patients",
          element: <CaregiverRewardSystemPatients />,
        },
      ],
    },

    {
      "caregiverRewardsSystem.caregiverPrizes": [
        {
          path: "/admin/caregiver-rewards-system/caregiver-prizes",
          element: <CaregiverRewardSystemPrize />,
        },
      ],
    },

    {
      "caregiverRewardsSystem.notifications": [
        {
          path: "/admin/caregiver-rewards-system/notifications",
          element: <CaregiverRewardSystemNotification />,
        },
      ],
    },

    {
      "caregiverRewardsSystem.points": [
        {
          path: "/admin/caregiver-rewards-system/points",
          element: <CaregiverRewardSystemPoints />,
        },
      ],
    },

    {
      "caregiverRewardsSystem.reports": [
        {
          path: "/admin/caregiver-rewards-system/reports",
          element: <CaregiverRewardSystemSetup />,
        },
      ],
    },
    {
      "caregiverRewardsSystem.setup": [
        {
          path: "/admin/caregiver-rewards-system/setup",
          element: <CaregiverRewardSystemSetup />,
        },
      ],
    },

    {
      path: "/admin/caregiver-rewards-system/referral-setup",
      element: <CaregiverRewardSystemRefSetup />,
    },

    // caregiver Reward system end

    // ticketing system
    {
      "ticketing.system.dashboard": [
        {
          path: "/admin/ticketing-system/dashboard",
          element: <TicketSystem />,
        },
      ],
    },

    {
      "ticketing.system.tickets": [
        {
          path: "/admin/ticketing-system/tickets",
          element: <Tickets />,
        },
        {
          path: "/admin/ticketing-system/tickets/add-ticket",
          element: <AddTicket />,
        },
        {
          path: "/admin/ticketing-system/tickets/print/:id",
          element: <TicketPrint />,
        },
        {
          path: "/admin/ticketing-system/tickets/view-ticket/:id",
          element: <TicketView />,
        },
        {
          path: "/admin/ticketing-system/tickets/edit-ticket/:id",
          element: <EditTicket />,
        },
      ],
    },

    {
      "ticketing.system.mytickets": [
        {
          path: "/admin/ticketing-system/my-tickets",
          element: <MyTickets />,
        },
        {
          path: "/admin/ticketing-system/my-tickets/add-ticket",
          element: <AddTicket />,
        },
        {
          path: "/admin/ticketing-system/my-tickets/print/:id",
          element: <TicketPrint />,
        },
        {
          path: "/admin/ticketing-system/my-tickets/view-ticket/:id",
          element: <TicketView />,
        },
        {
          path: "/admin/ticketing-system/my-tickets/edit-ticket/:id",
          element: <EditTicket />,
        },
      ],
    },
    {
      "ticketing.system.incomingticketmails": [
        {
          path: "/admin/ticketing-system/incoming-ticket-emails",
          element: <IncomingTicketEmails />,
        },
      ],
    },

    {
      path: "/admin/ticketing-system/user",
      element: <User />,
    },

    {
      path: "/admin/ticketing-system/user/add-user",
      element: <UserAddUser />,
    },

    {
      "ticketing.report.ticket-users": [
        {
          path: "/admin/ticketing-system/ticket-user",
          element: <TicketsByUser />,
        },
      ],
    },
    {
      "ticketing.report.ticket-category": [
        {
          path: "/admin/ticketing-system/ticket-category",
          element: <TicketsByCategory />,
        },
      ],
    },
    {
      "ticketing.system.category": [
        {
          path: "/admin/ticketing-system/categories",
          element: <Categories />,
        },

        {
          path: "/admin/ticketing-system/categories/add-new",
          element: <AddNewCategory />,
        },
      ],
    },
    {
      "ticketing.system.mail.config": [
        {
          path: "/admin/ticketing-system/mail-config",
          element: <MailConfig />,
        },
      ],
    },

    // ticketing system end

    // survey system start
    {
      "surveySystem.dashboard": [
        {
          path: "/admin/survey-system/dashboard",
          element: <SurveySystemDashboard />,
        },
      ],
    },

    {
      "surveySystem.pendingPatientsSurvey": [
        {
          path: "/admin/survey-system/pending-patients-survey",
          element: <PendingPatientSurvey />,
        },
      ],
    },
    {
      "surveySystem.pendingCaregiverSurvey": [
        {
          path: "/admin/survey-system/pending-caregiver-survey",
          element: <CaregiverSurvey />,
        },
      ],
    },
    {
      "surveySystem.patients": [
        {
          path: "/admin/survey-system/patients",
          element: <Patients />,
        },
      ],
    },

    {
      "surveySystem.caregivers": [
        {
          path: "/admin/survey-system/caregivers",
          element: <Caregivers />,
        },
      ],
    },

    {
      "surveySystem.reports": [
        {
          path: "/admin/survey-system/reports",
          element: <Reports />,
        },
      ],
    },

    {
      "surveySystem.setup": [
        {
          path: "/admin/survey-system/setup",
          element: <SurveySystemSetup />,
        },
      ],
    },

    // survey system end

    // notification system start
    {
      "notification.dashboard": [
        {
          path: "/admin/notification-system/dashboard",
          element: <NotificationSystemDashboard />,
        },
      ],
    },

    {
      "notification.system": [
        {
          path: "/admin/notification-system/chat",
          element: <Chat />,
        },

        {
          path: "/admin/notification-system/caregiver-sms-blast",
          element: <CaregiverSms />,
        },

        {
          path: "/admin/notification-system/caregiver-sms-blast/view/:id",
          element: <CaregiverSmsView />,
        },
        {
          path: "/admin/notification-system/caregiver-sms-blast/add",
          element: <AddCaregiverSMSBlast />,
        },

        {
          path: "/admin/notification-system/templates",
          element: <Templates />,
        },

        {
          path: "/admin/notification-system/queues",
          element: <Queues />,
        },

        {
          path: "/admin/notification-system/category",
          element: <NotificationCategories />,
        },
        {
          path: "/admin/notification-system/category/add-new-notification-category",
          element: <AddNotificationCategory />,
        },
      ],
    },

    {
      "notification.caregiveremailblast": [
        {
          path: "/admin/notification-system/caregiver-email-blast",
          element: <CaregiverEmail />,
        },

        {
          path: "/admin/notification-system/caregiver-email-blast/view/:id",
          element: <CaregiverSmsView />,
        },

        {
          path: "/admin/notification-system/caregiver-email-blast/add",
          element: <AddCaregiverSMSBlast />,
        },
      ],
    },
    {
      "notification.patientsmsblast": [
        {
          path: "/admin/notification-system/patient-sms-blast",
          element: <PatientSmsBlast />,
        },

        {
          path: "/admin/notification-system/patient-sms-blast/view/:id",
          element: <CaregiverSmsView />,
        },

        {
          path: "/admin/notification-system/patient-sms-blast/add",
          element: <AddCaregiverSMSBlast />,
        },
      ],
    },

    {
      "notification.timesheetsmsblast": [
        {
          path: "/admin/notification-system/timesheet-sms-blast",
          element: <OldTimesheetSms />,
        },

        {
          path: "/admin/notification-system/timesheet-sms-blast/view/:id",
          element: <CaregiverSmsView />,
        },

        {
          path: "/admin/notification-system/timesheet-sms-blast/add",
          element: <AddCaregiverSMSBlast />,
        },
      ],
    },

    {
      "notification.compliancesmsblast": [
        {
          path: "/admin/notification-system/compliance-sms-blast",
          element: <ComplianceSmsBlast />,
        },

        {
          path: "/admin/notification-system/compliance-sms-blast/view/:id",
          element: <CaregiverSmsView />,
        },

        {
          path: "/admin/notification-system/compliance-sms-blast/add",
          element: <AddCaregiverSMSBlast />,
        },
      ],
    },

    // notification system end

    // complience Management start
    {
      "compliance.management": [
        {
          path: "/admin/compliance-management/dashboard",
          element: <ComplianceManagementDashboard />,
        },

        {
          path: "/admin/compliance-management/compliance-overview",
          element: <ComplianceOverview />,
        },

        {
          path: "/admin/compliance-management/setup",
          element: <ComplianceManagementSetup />,
        },
      ],
    },

    // complience Management end

    // multi lingual call blast start

    {
      "inservice.system": [
        {
          path: "/admin/inservice-system",
          element: <InserviceSystemDashboard />,
        },
        {
          path: "/admin/inservice-system/dashboard",
          element: <InserviceSystemDashboard />,
        },
        {
          path: "/admin/inservice-system/caregivers",
          element: <InserviceCaregivers />,
        },
        {
          path: "/admin/inservice-system/caregiver-view",
          element: <InserviceCaregiverView />,
        },
        {
          path: "/admin/inservice-system/inservices",
          element: <Inservices />,
        },
        {
          path: "/admin/inservice-system/bundle",
          element: <Bundle />,
        },
        {
          path: "/admin/inservice-system/add-bundle",
          element: <AddBundle />,
        },
        {
          path: "/admin/inservice-system/edit-bundle",
          element: <EditBundle />,
        },
        {
          path: "/admin/inservice-system/inservice-setup/video",
          element: <InserviceVideo />,
        },
        {
          path: "/admin/inservice-system/inservice-setup/add-video",
          element: <InserviceAddVideo />,
        },
        {
          path: "/admin/inservice-system/inservice-setup/edit-video",
          element: <InserviceEditVideo />,
        },
        {
          path: "/admin/inservice-system/bundle-status",
          element: <BundleStatus />,
        },
        {
          path: "/admin/inservice-system/video-complete",
          element: <VideoComplete />,
        },
        {
          path: "/admin/inservice-system/hha-exports/manual",
          element: <Manual />,
        },
        {
          path: "/admin/inservice-system/settings/hha-topics",
          element: <HHaTopics />,
        },
        {
          path: "/admin/inservice-system/settings/pay-code",
          element: <PayCode />,
        },
      ],
    },
    {
      "callblast.system": [
        {
          path: "/admin/multi-lingual-call-blast/dashboard",
          element: <MultiLingualDashboard />,
        },

        {
          path: "/admin/multi-lingual-call-blast/blasts",
          element: <MultiLingualBlasts />,
        },
        {
          path: "/admin/multi-lingual-call-blast/blasts/edit",
          element: <MultiLingualEditBlasts />,
        },
        {
          path: "/admin/multi-lingual-call-blast/blasts/add",
          element: <MultiLingualAddBlasts />,
        },
        {
          path: "/admin/multi-lingual-call-blast/blasts/view",
          element: <MultiLingualViewBlasts />,
        },
      ],
    },
    // multi lingual call blast end

    // pto system start

    {
      "pto.system": [
        {
          path: "/admin/pto-system/dashboard",
          element: <PtoSystemDashboard />,
        },

        {
          path: "/admin/pto-system/caregiver-pto",
          element: <CaregiverPto />,
        },

        {
          path: "/admin/pto-system/office-staff-pto",
          element: <OfficeStaffPto />,
        },

        {
          path: "/admin/pto-system/reports",
          element: <PtoSystemSetup />,
        },
        {
          path: "/admin/pto-system/setup",
          element: <PtoSystemSetup />,
        },
      ],
    },

    // pto system end

    // recruiting onboarding system start
    {
      "recruiting.onboarding": [
        {
          path: "/admin/recruiting-onboarding-system/dashboard",
          element: <RecruitingOnboardingDashboard />,
        },

        {
          path: "/admin/recruiting-onboarding-system/qr-campaign-management",
          element: <QRCampaignManagement />,
        },

        {
          path: "/admin/recruiting-onboarding-system/recruiting-management",
          element: <RecruitingManagement />,
        },

        {
          path: "/admin/recruiting-onboarding-system/onboarding-management",
          element: <OnboardingManagement />,
        },

        {
          path: "/admin/recruiting-onboarding-system/training-management",
          element: <TrainingManagement />,
        },

        {
          path: "/admin/recruiting-onboarding-system/hr-approval",
          element: <HRApproval />,
        },
        {
          path: "/admin/recruiting-onboarding-system/management",
          element: <HRApproval />,
        },
        {
          path: "/admin/recruiting-onboarding-system/reports",
          element: <HRApproval />,
        },
        {
          path: "/admin/recruiting-onboarding-system/setup",
          element: <HRApproval />,
        },

        {
          path: "/admin/recruiting-onboarding-system/chat",
          element: <RecruitingOnboardingChat />,
        },

        {
          path: "/admin/recruiting-onboarding-system/document-received",
          element: <DocumentRecieved />,
        },

        {
          path: "/admin/recruiting-onboarding-system/stage-reports",
          element: <StageReports />,
        },

        {
          path: "/admin/recruiting-onboarding-system/lead-reports",
          element: <LeadReports />,
        },

        {
          path: "/admin/recruiting-onboarding-system/other",
          element: <OtherReports />,
        },

        {
          path: "/admin/recruiting-onboarding-system/setup-1",
          element: <RecruitingOnboardingSet1 />,
        },

        {
          path: "/admin/recruiting-onboarding-system/setup-2",
          element: <RecruitingOnboardingSet2 />,
        },

        {
          path: "/admin/recruiting-onboarding-system/setup-3",
          element: <RecruitingOnboardingSet3 />,
        },

        {
          path: "/admin/recruiting-onboarding-system/setup-4",
          element: <RecruitingOnboardingSet4 />,
        },
      ],
    },
    // recruiting onboarding system end

    // Ai report start
    {
      "ai.report": [
        {
          path: "/admin/ai-report",
          element: <AIReports />,
        },
        {
          path: "/admin/ai-report/:chatId",
          element: <AIReports />,
        },
      ],
    },
    // Ai report end
    // AI Staffing Agent start
    {
      "ai.staffing.agent": [
        {
          path: "/admin/ai-staffing-agent",
          element: <AIStaffingAgent />,
        },
      ],
    },
    // AI Staffing Agent end
  ];

  function extractSystemNames(items) {
    return items?.reduce((acc, item) => {
      acc.push(item.SystemName);

      if (Array.isArray(item.children) && item.children.length) {
        acc.push(...extractSystemNames(item.children));
      }
      return acc;
    }, []);
  }

  const allSystemNames = extractSystemNames(userPermission);

  const adminRoutes = getRoutesBySystemNames(allSystemNames);

  const commonRoutes = [
    { path: "login", element: <Login /> },
    { path: "forgot-password", element: <ForgetPassword /> },
    { path: "reset-password", element: <ResetPassword /> },

    {
      path: "/guest-login/:id",
      element: <AccessTimesheetView />,
    },
    {
      path: "/secure/chat/:orgId/:msgId",
      element: <SecureMessage />,
    },
    {
      path: "secure/blast/:orgId/:msgId",
      element: <LogSecureMessage />,
    },
    {
      path: "/s/c/i/:orgId/:msgId",
      element: <ChatImgDownload />,
    },

    {
      path: "/chats/s/:id/:code",
      element: <TimesheetSecureMessage />,
    },
    {
      path: "/t/:id",
      element: <TimesheetManagementView />,
    },
    {
      path: "/m-r/:orgId/:scheduleShiftKey",
      element: <ShiftAssignmentRequest />,
    },
    {
      path: "/i-l/:orgId/:interestedKey",
      element: <CaregiverConfirmation />,
    },
    {
      path: "/secure/message/:orgId/:secureKey",
      element: <AiStaffingSecureMessage />,
    },
  ];

  if (role === "guest_timesheet_user") {
    commonRoutes.push(
      {
        path: "/single-visit",
        element: <SingleVisit />,
      },
      {
        path: "/group-visit",
        element: <GroupVisit />,
      },
      {
        path: "/group-t/:id",
        element: <GroupTimesheet />,
      }
    );
  }
  const superAdminRoutes = [
    {
      path: "/",
      element: <Dashboard />,
    },
    {
      path: "dashboard",
      element: <Dashboard />,
    },

    // Agency Maintenance

    {
      path: "agency/maintenance",
      element: <AgencyMaintenance />,
    },
    {
      path: "agency/add",
      element: <AddAgency />,
    },
    {
      path: "agency/edit/:id",
      element: <EditAgency />,
    },

    {
      path: "agency/users/:id",
      element: <AgencyUser />,
    },
    {
      path: "agency/add-user/:id",
      element: <AddAgencyUser />,
    },
    {
      path: "agency/edit-user/:id",
      element: <EditAgencyUser />,
    },

    // API Reports

    {
      path: "api-report",
      element: <APIReports />,
    },
    {
      path: "compliance-ai-report",
      element: <ComplianceAIReport />,
    },
    // API Reports

    {
      path: "sms-audit",
      element: <SMSAudit />,
    },

    // SetUp

    // Phone Carrier

    {
      path: "phone-carrier",
      element: <PhoneCarrier />,
    },
    {
      path: "itp-smtp-config",
      element: <ITPSMTPConfig />,
    },
  ];

  const excludedPaths = commonRoutes.map((item) => item.path);

  const hidePartials = [
    ...excludedPaths,
    "/pdf/:name",
    "/ticket-pdf/:name",
  ].some((path) => matchPath({ path, end: true }, location.pathname));

  useEffect(() => {
    // ReviewNotes:-P2- Public page handling should be managed via the router or via different method.
    if (!location.pathname?.startsWith("/mockups")) {
      if (!hidePartials && !authToken?.access_token) {
        navigate("/login");
      }
    }
  }, [authToken?.access_token]);

  useEffect(() => {
    setTimeout(() => {
      dispatch(hide());
    }, 5000);
  }, [ifShowAlert]);

  useEffect(() => {
    AOS.init({
      duration: 1000, // Animation duration (default: 400ms)
      offset: 100, // Offset (distance in px before animation starts)
      easing: "ease-in-out", // Easing function
      once: true, // Whether animation should happen only once
    });
  }, []);

  let showPageNotFound = false;

  if (
    (adminRoutes?.length > 0 && superAdminRoutes?.length > 0) ||
    (superAdminRoutes?.length > 0 && role === "System")
  ) {
    showPageNotFound = true;
  }

  const getAllPaths = (mapping) => {
    return mapping.flatMap((item) => {
      if (item.path) return [item.path];
      // If values are arrays of routes
      return Object.values(item).flatMap((arr) =>
        arr.map((route) => route.path)
      );
    });
  };

  // Usage:
  const allPaths = getAllPaths(componentMapping);
  useEffect(() => {
    // If NOT logged in → restrict protected routes
    if (!authToken) {
      allPaths?.forEach((item) => {
        if (item === location.pathname) {
          navigate("/login");
        }
      });
    }
  }, [authToken, location.pathname]);

  // useEffect(() => {
  //   if (userPermission?.length === 0 || !userPermission) return;
  //   // If user is logged in → NEVER allow staying on login page
  //   console.log("userPermission", userPermission);
  //   const parent = userPermission?.[0];
  //   const child = parent?.children?.[0]; // may be undefined

  //   const parentSlug = parent?.Slug;
  //   const childSlug = child?.Slug;
  //   console.log("userPermission2", parentSlug, childSlug);
  //   if (authToken && role != "guest_timesheet_user") {
  //     console.log("userPermission3", parentSlug, childSlug);
  //     if (location.pathname === "/login" && role == "Agency") {
  //       console.log("userPermission4", parentSlug, childSlug);
  //       if (childSlug) {
  //         console.log("userPermission5", parentSlug, childSlug);
  //         navigate(`/admin/${parentSlug}/${childSlug}`);
  //       } else {
  //         console.log("userPermission6", parentSlug, childSlug);
  //         navigate(`/admin/${parentSlug}`);
  //       }
  //     } else {
  //       console.log("userPermission7", parentSlug, childSlug);
  //       navigate(`/dashboard`);
  //     }
  //     return;
  //   }
  // }, [userPermission]);

  return (
    <div id="layout-wrapper">
      {/* <ReactTooltip id="global-tooltip" /> */}
      <GlobalTooltip />
      {!hidePartials && <SideNav isComingSoon={isComingSoon} />}

      {!hidePartials && (
        <>
          <HomeCareHeader />
          <PagesTabs />
          {location.pathname?.startsWith("/mockups") && (
            <MockupPagesTabs location={location} />
          )}
        </>
      )}

      {/* ReviewNotes:- remove name of notification to Alert /Done  */}
      {ifShowAlert?.showAlert && (
        <div className="notify row justify-center">
          <Alerts type={ifShowAlert.type} message={ifShowAlert.message} />
        </div>
      )}
      <AppWrapper>
        <Routes>
          <Route
            path="/mockups/admin/ai-report-agent"
            element={<AIReportMockups />}
          />

          <Route
            path="/mockups/admin/compliance-agent"
            element={<MockupsComplianceAgent />}
          />

          <Route
            path="/mockups/admin/credits"
            element={<MockupsAiWorkFlowAgentCredits />}
          />

          <Route
            path="/mockups/admin/ai-compliance-automation/dashboard"
            element={<AiComplianceDashboard />}
          />
          <Route
            path="/mockups/admin/ai-compliance-automation/caregiver-compliance-management"
            element={<AIComplianceAutomation />}
          />

          <Route
            path="/mockups/admin/ai-compliance-automation/settings"
            element={<AIComplianceSetting />}
          />

          {/* Invina route start */}
          <Route
            path="mockups/admin/patients-intake-portal/dashboard"
            element={<InvinaDashboard />}
          />
          <Route
            path="mockups/admin/patients-intake-portal/referrals"
            element={<Referrals />}
          />
          <Route
            path="/mockups/admin/patients-intake-portal/referrals/add"
            element={<AddReferralsForm />}
          />
          <Route
            path="/mockups/admin/patients-intake-portal/referrals/edit"
            element={<AddReferralsForm />}
          />
          <Route
            path="/mockups/admin/patients-intake-portal/referrals/view"
            element={<ViewReferralsForm />}
          />
          <Route
            path="mockups/admin/patients-intake-portal/patients"
            element={<InvinaPatientsDashboard />}
          />
          <Route
            path="/mockups/admin/patients-intake-portal/patients/add"
            element={<AddPatients />}
          />
          <Route
            path="/mockups/admin/patients-intake-portal/patients/edit"
            element={<EditPatients />}
          />
          <Route
            path="/mockups/admin/patients-intake-portal/patients/view"
            element={<ViewPatients />}
          />
          <Route
            path="mockups/admin/patients-intake-portal/user-maintenance"
            element={<InvinaUserMaintenace />}
          />
          <Route
            path="mockups/admin/patients-intake-portal/user-maintenance/add"
            element={<InvinaAddUserMaintenance />}
          />
          <Route
            path="mockups/admin/patients-intake-portal/reports"
            element={<InvinaReports />}
          />
          <Route
            path="mockups/admin/patients-intake-portal/setup"
            element={<InvinaSetup />}
          />

          {/* Invina route start */}
          <Route path="mockups/admin/dashboard" element={<InvinaDashboard />} />
          <Route
            path="mockups/admin/patients"
            element={<InvinaPatientsDashboard />}
          />

          <Route
            path="/mockups/admin/inservice-agent"
            element={<InserviceAgent />}
          />
          <Route
            path="/mockups/admin/attendance-agent"
            element={<AttendanceAgent />}
          />
          <Route
            path="/mockups/admin/ai-staffing-agent"
            element={<SelfManagement />}
          />
          <Route
            path="/mockups/admin/clock-reminder/dashboard"
            element={<ClockReminder />}
          />
          <Route
            path="/mockups/admin/clock-reminder/settings"
            element={<ClockReminderSetting />}
          />
          <Route
            path="/mockups/admin/interested-caregivers"
            element={<InterestedCaregivers />}
          />
          {commonRoutes.map((route) => (
            <Route key={route.path} {...route} />
          ))}

          <Route
            path="/"
            element={<ProtectedRoute allowedRoles={["System"]} />}
          >
            {superAdminRoutes.map((route) => (
              <Route key={route.path} {...route} />
            ))}
          </Route>
          <Route path="profile" element={<Profile />} />

          <Route
            path="/"
            element={<ProtectedRoute allowedRoles={["Agency", "User"]} />}
          >
            <Route path="/pdf/:name" element={<PDFViewer />} />
            <Route path="/ticket-pdf/:name" element={<TicketPDF />} />
            {/* {(authToken?.role === "Agency" || authToken?.role === "User") && (
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          )} */}
            {adminRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={isComingSoon ? <ComingSoon /> : route.element}
              />
            ))}
          </Route>

          {/* ReviewNotes:-P1- Avoid ternary condition two level */}

          {showPageNotFound && <Route path="*" element={<PageNotFound />} />}
        </Routes>
      </AppWrapper>
      {!hidePartials && <HomeCareFooter />}
    </div>
  );
}
export default App;
