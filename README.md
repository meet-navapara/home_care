# React + Vite Project

This is a **React** project built with **Vite** for fast development and optimized builds. It includes essential dependencies for state management, UI components, and API interactions.

📌 Tech Stack

- **Framework**: React + Vite
- **State Management**: React Hooks
- **Routing**: React Router
- **Package Manager**: npm / yarn

**Versions**---

- **React**: 18.2.0
- **Vite**: ^5.2.0
- **Node.js**: 22.13.1
- **npm**: 10.9.2

📦 **Dependencies**
The project uses the following major dependencies:

**Dependency Version Description**
**@mui/material**: ^5.15.19   ////Material UI for styling
**@reduxjs/toolkit**: ^2.2.5    ////State management
**aos**: ^2.3.4    ////Scroll animations
**axios**: ^1.7.2    ////API requests
**crypto-js**: ^4.2.0    ////Encryption utilities
**react-hook-form**: ^7.54.2    ////Form handling
**react-icons**: ^5.2.1     ////Icons library
**react-router-dom**: ^7.1.1    ////Routing
**react-signature-canvas**: ^1.0.7 Signature input
**remixicon**: ^4.6.0 Icon pack

🚀 **Getting Started**

1️⃣ **Install Dependencies**

. npm install

2️⃣ **Start the Development Server**

. npm run dev

**The application will run at:**
🔗 http://localhost:5173/ (**default Vite port**)

3️⃣ **Build the Project**

. npm run build
This will generate an optimized production-ready build inside the dist/ folder.

4️⃣ **Preview the Production Build**

. npm run preview
This starts a local server to preview the production build.

🛠️ **Environment Variables**
Create a .env file in the root directory and add the necessary environment variables:
. VITE_API_URL=https://your-api-url.com

📂 **Folder Structure**

|  
+---node_modules
|  
+---public
| vite.svg
|  
\---src
| .DS_Store
| App.css
| App.jsx
| index.css
| main.jsx
|  
 +---Alert
| Alerts.jsx
|  
 |  
 +---FormatUSNumber
| FormatUSNumber.jsx
|  
 +---HomeCareAdmin
| +---Components
| | +---AdminDashboard
| | | AdminDashboard.jsx
| | |  
 | | \---SideBar
| | SideBar.jsx
| |  
 | \---Pages
| +---AiCallSentiment
| | AiCallSentiment.jsx
| | AiCallSentimentCalls.jsx
| | AiCallSentimentNavbar.jsx
| |  
 | +---AiWorkflowAgent
| | AiWorkflowAgent.jsx
| |  
 | +---CaregiverAvailabilityWorkPool
| | CaregiverAvailabilityWorkPoolBlast.jsx
| | CaregiverAvailabilityWorkPoolDashboard.jsx
| | CaregiverAvailabilityWorkPoolNavbar.jsx
| |  
 | +---CaregiverRewardSystem
| | CaregiverRewardSystemDashboard.jsx
| | CaregiverRewardSystemMainpage.jsx
| | CaregiverRewardSystemNotification.jsx
| | CaregiverRewardSystemPatients.jsx
| | CaregiverRewardSystemPoints.jsx
| | CaregiverRewardSystemPrize.jsx
| | CaregiverRewardSystemReferrels.jsx
| | CaregiverRewardSystemRefSetup.jsx
| | CaregiverRewardSystemSetup.jsx
| | CaregiverRewardSystemTopnav.jsx
| |  
 | +---ComplianceManagement
| | ComplianceManagement.jsx
| |  
 | +---IncidentTracking
| | IncidenetTrackingSetup.jsx
| | IncidentTrackingDashboard.jsx
| | IncidentTrackingNavbar.jsx
| | IncidentTrackingTracking.jsx
| |  
 | +---MultiLingualCallBlast
| | MultiLingualCallBlast.jsx
| |  
 | +---NotificationSystem
| | NotificationSystem.jsx
| |  
 | +---OfficePtoSystem
| | OfficePtoSystem.jsx
| |  
 | +---OnlineFormData
| | OnlineFormData.jsx
| | OnlineFormDataView.jsx
| |  
 | +---RcruitingOnboardingSystem
| | RecruitingOnboardingSystem.jsx
| |  
 | +---ReportAnalysis
| | ReportAnalysesView.jsx
| | ReportAnalysis.jsx
| | ReportCategory.jsx
| |  
 | +---Setup
| | AddForm.jsx
| | Setup.jsx
| |  
 | +---SurveySystem
| | SurveySystem.jsx
| |  
 | +---TicketingSystem
| | TicketingSystem.jsx
| | TicketingSystemTickets.jsx
| |  
 | +---TimesheetManagement
| | TimesheetManagementAutojobs.jsx
| | TimesheetManagementCustomization.jsx
| | TimesheetManagementDashboard.jsx
| | TimesheetManagementDigitalSystem.jsx
| | TimesheetManagementReason.jsx
| | TimesheetManagementView.jsx
| |  
 | +---UserMaintinance
| | AddUser.jsx
| | UserMaintenance.jsx
| |  
 | \---VisitVarifications
| VisitVarification.jsx
| VisitVarificationPreview.jsx
|  
 +---HomeCareModules
| +---Components
| | +---AgencyMaintenance
| | | +---AddAgency
| | | | | AddAgency.jsx
| | | | |  
 | | | | \---AddAgencyForm
| | | | AddAgencyForm.jsx
| | | |  
 | | | +---AgencyChangePassword
| | | | AgencyChangePassword.jsx
| | | |  
 | | | +---AgencyMaintenanceListing
| | | | AgencyFilter.jsx
| | | | AgencyListing.jsx
| | | | AgencyMaintenance.jsx
| | | | DeleteAgency.jsx
| | | |  
 | | | +---AgencyUser
| | | | | AgencyUser.jsx
| | | | |  
 | | | | +---AddAgencyUser
| | | | | AddAgencyUser.jsx
| | | | |  
 | | | | +---AgencyUserListing
| | | | | AgencyUserFilter.jsx
| | | | | AgencyUserListing.jsx
| | | | | AgencyUserPagination.jsx
| | | | | DeleteAgencyUser.jsx
| | | | |  
 | | | | \---EditAgencyUser
| | | | EditAgencyUser.jsx
| | | |  
 | | | \---EditAgency
| | | | EditAgency.jsx
| | | |  
 | | | +---AgencyMaintain
| | | | | AgencyMaintain.jsx
| | | | |  
 | | | | +---HomeCareManagement
| | | | | HomeCareEmailOption.jsx
| | | | | HomeCareFTP.jsx
| | | | | HomeCareManagement.jsx
| | | | | HomeCareReplication.jsx
| | | | |  
 | | | | +---MessagingDetails
| | | | | AgencyProvider.jsx
| | | | | MessagingDetails.jsx
| | | | |  
 | | | | +---OtherAPI
| | | | | OtherAPI.jsx
| | | | |  
 | | | | +---Permissions
| | | | | Permissions.jsx
| | | | |  
 | | | | \---SMTPDetails
| | | | AgencyEmail.jsx
| | | | SMTPDetails.jsx
| | | |  
 | | | +---CustomMultiSelect
| | | | CustomMultiSelect.jsx
| | | |  
 | | | \---EditAgencyForm
| | | EditAgencyForm.jsx
| | |  
 | | +---Dashboard
| | | Dashboard.css
| | | Dashboard.jsx
| | |  
 | | +---HomeCareFooter
| | | HomeCareFooter.jsx
| | |  
 | | +---HomeCareHeader
| | | HomeCareHeader.jsx
| | | HomeCareHeaderLogout.jsx
| | |  
 | | +---MediaQuery
| | | useMediaQuery.jsx
| | |  
 | | +---Reports
| | | +---APiReports
| | | | APIReports.jsx
| | | |  
 | | | \---SMSReports
| | | | SMSReports.jsx
| | | |  
 | | | \---SMSReportList
| | | SMSReportList.jsx
| | |  
 | | \---SetUp
| | +---HomeCareManagementSoftware
| | | | HomeCareManagementSoftware.jsx
| | | |  
 | | | +---AddHomeCareForm
| | | | AddHomeCareForm.jsx
| | | |  
 | | | +---DeleteHomeCare
| | | | DeleteHomeCare.jsx
| | | |  
 | | | +---EditHomeCare
| | | | EditHomeCare.jsx
| | | |  
 | | | \---HomeCareManagementList
| | | HomeCareList.jsx
| | | HomeCarePagination.jsx
| | |  
 | | \---PhoneCarrier
| | | PhoneCarrier.jsx
| | |  
 | | +---AddPhoneCarrierForm
| | | AddPhoneCarrierForm.jsx
| | |  
 | | +---DeletePhoneCarrier
| | | DeletePhoneCarrier.jsx
| | |  
 | | +---EditPhoneCarrier
| | | EditPhoneCarrier.jsx
| | |  
 | | \---PhoneCarrierList
| | PhoneCarrierList.jsx
| |  
 | \---SideNav
| sideNav.css
| SideNav.jsx
|  
 +---Loader
| loader.css
| Loader.jsx
|  
 +---Login
| Login.jsx
|  
 +---MaskingValue
| MaskingValue.jsx
|  
 +---PageNotFound
| PageNotFound.jsx
|  
 +---Pagination
| Pagination.jsx
|  
 +---ProtectedRoutes
| ProtectedRoutes.jsx
|  
 +---Services
| api.jsx
| ApiService.jsx
| AuthServices.jsx
| UserApiServices.jsx
|  
 +---Slices
| AlertSlice.jsx
| NavBarSlice.jsx
|  
 \---Store
Store.jsx
| .env
| .env.example
| .eslintrc.cjs
| .gitattributes
| .gitignore
| index.html
| package-lock.json
| package.json
| README.md
| tailwind.config.js
| vite.config.js
# home_care
# home_care
# home_care
