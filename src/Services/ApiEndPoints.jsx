// ReviewNotes:-P2- Rename SYSTEM_MASTER to SYSTEM_MASTER

const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    MFA_LOGIN: `auth/mfa/login`,
    PROFILE: "/user/profile",
    PROFILE_MFA_USER: `/user/mfa/setup`,
    PROFILE_MFA_VARIFY: `/user/mfa/verify`,
    PROFILE_MFA_DISABLE: `/user/mfa/disable`,
    SYSTEM_MODULES: "/auth/system-modules",
    USER_MODULES: "/auth/modules-by-login-user",
    SYSTEM_MASTER: "/auth/system-master",
    CHANGE_PASSWORD: "/user/profile/change-password",
    CHANGE_PROFILE_PICTURE: "/user/profile/upload-photo",
    CHANGE_PROFILE_DETAILS: "/user/profile/info",
    SESSIONS: "/user/profile/sessions",
    LOGOUT_SESSION: (id) => `/user/profile/sessions/terminate/${id}`,
    LOGOUT_ALL_OTHER_SESSION: (id) =>
      `/user/profile/sessions/other-terminate/${id}`,
    DB_CHECK_CONFIGURE: (moduleName) =>
      `/organization/db-check-configure/${moduleName}`,
    FORGOT_PASSWORD_ID: (id) => `/auth/forgot-password/id/${id}`,
    FORGOT_PASSWORD_EMAIL: `/auth/forgot-password/email`,
    RESET_PASSWORD: `/auth/set-new-password`,
    TIMESHEET_GUEST_LOGIN: (id) => `/guest/timesheet/user/login/${id}`,
  },
  AGENCY: {
    BASE: "/organization",
    GET_BY_ID: (id) => `/organization/${id}`,
    EDIT: (id) => `/organization/${id}`,
    DELETE: (id) => `/organization/${id}`,
    MODULES_LIST: (id) => `/organization/module-list/${id}`,
    GET_CUSTOM_TAB: (id) => `/organization/get-custom-tab/${id}`,
    GET_CUSTOM_TAB_PERMISSION: (data) =>
      `/organization/get-custom-tab/permissions/${data?.id}/${data?.permissionId}`,
    MESSAGE: (id) => `/organization/message/${id}`,
    MESSAGE_ADD_UPDATE: (id) => `/organization/message/${id}`,
    MESSAGE_PROVIDER_TEST: (id) => `/organization/test-messages/${id}`,
    SMTP: (id) => `/organization/smtp/${id}`,
    SMTP_ADD_UPDATE: (id) => `/organization/smtp/${id}`,
    SMTP_MAIL_TEST: (id) => `/organization/test-smtp/${id}`,
    HHA: (id) => `/organization/hha-exchange/${id}`,
    HHA_OFFICES: (id) => `/organization/offices/${id}`,
    HHA_ADD_UPDATE: (id) => `/organization/hha-exchange/${id}`,
    TEST_REPLICATION: `/organization/test-repilcation`,
    HHA_TEST_API: "/organization/test-exchange",
    OTHER_API: (id) => `/organization/otherapis/${id}`,
    OTHER_API_ADD_UPDATE: (id) => `/organization/otherapi/${id}`,
    ASSIGN_PERMISSION: (id) => `/organization/assign-permission/${id}`,
    ASSIGN_CHILD_PERMISSION: (id) =>
      `/organization/assign-child-permission/${id}`,
    ASSIGN_PERMISSION_ADD_UPDATE: (id) =>
      `/organization/assign-permission/${id}`,
  },

  USER: {
    BASE: (id) => `/user/list/${id}`,
    ADD: (id) => `/user/${id}`,
    GET_BY_ID: (id) => `/user/${id}`,
    MODULES: (id) => `/user/modules/${id}`,
    ASSIGN_PERMISSION: (id) =>
      `/organization/assign-permissions-with-child/${id}`,
    DELETE: (id) => `/user/${id}`,
    EDIT: (id) => `/user/${id}`,
  },
  SETUP: {
    PHONE_CARRIERS: {
      BASE: "/phone-carriers",
      GET_BY_ID: (id) => `/phone-carriers/${id}`,
      DELETE: (id) => `/phone-carriers/${id}`,
      EDIT: (id) => `/phone-carriers/${id}`,
    },
    ITP_SMTP_CONFIG: {
      BASE: "/system-config/smtp",
      EDIT: `/system-config/smtp/update`,
    },
  },
  REPORTS: {
    SMS_AUDIT: {
      GET: `/reports/sms-audit`,
      GET_BY_ID: (id) => `/reports/sms-audit/code/${id}`,
      FILTER_DATA: `/reports/sms-audit/smsfilters`,
    },
    COMPLIANCE_AI_REPORT: {
      GET: `ai-credits/summary`,
      GET_BY_ID: (id) => `ai-credits/${id}`,
      GET_AGENCIES_LIST_FILTER: `ai-credits/organizations`,
    },
  },

  ADMIN: {
    TIME_SHEET: {
      DASHBOARD: {
        BASE: "/timesheet-system/dashboard",
        COORDINATORS: "/timesheet-system/dashboard-coordinator",
        COORDINATORS_CHART: "/timesheet-system/dashboard-coordinator-timesheet",
        DISCIPLINE_CHART:
          "/timesheet-system/dashboard-timesheets-by-discipline",
        MOST_CAREGIVER: "/timesheet-system/getTopCaregiversWithMostSubmissions",
        MOST_CAREGIVER_EXCEL:
          "/timesheet-system/getTopCaregiversWithMostSubmissionsExcel",
        VISITS_PAST_TIMELY_FILING:
          "/timesheet-system/getVisitsPastTimelyFiling",
        VISIT_PAST_TIMELY_FILING_EXCEL:
          "/timesheet-system/getVisitsPastTimelyFilingExcel",
        INCOMPLETE_CAREGIVERS:
          "/timesheet-system/getCaregiversWithIncompleteTimesheets",
        CAREGIVER_INCOMPLETE_EXCEL:
          "/timesheet-system/getCaregiversWithIncompleteTimesheetsExcel",
        GET_EDIT_REQUEST: "/timesheet-system/timesheet-edit-requests",
        EDIT_REQ_EXCEL: "/timesheet-system/timesheet-edit-requests-excel",
      },
      DIGITAL_TIMESHEET: {
        BASE: "/timesheet-system",
        FILTERS: "/timesheet-system/timesheet-filters",

        SINGLE_VISIT: `/timesheet-system/guest-caregiver-timesheets/single`,
        GROUP_VISIT: `/timesheet-system/guest-caregiver-timesheets/group`,
        GROUP_TIMESHEET: (id) =>
          `/timesheet-system/guest/group-timesheet-view/${id}`,
        SINGLE_TIMESHEET: (id) =>
          `/timesheet-system/guest/timesheet-view/${id}`,
        LOGO: (id) => `/timesheet-system/getTimesheetOrgLogo/${id}`,
        VIEW: (id) => `/timesheet-system/timesheet-view/${id}`,
        SEND_VIA_EMAIL_SMS: `/timesheet-system/send-bulk-timesheet`,
        EXPORT: `/timesheet-system/export-timesheet`,
        BULK_EXPORT: `/timesheet-system/exportall-timesheet`,
        VIEW_STORE: (id) => `/timesheet-system/timesheet-store/${id}`,
        GROUP_TIMESHEET_STORE: (id) =>
          `/timesheet-system/timesheet-store-group-data/${id}`,
        TIME_EDIT_REQUEST: `/timesheet-system/request-edit`,
        SINGLE_EDIT_REQUEST: `/timesheet-system/guest-single-request-edit`,
        GROUP_EDIT_REQUEST: `/timesheet-system/guest-group-request-edit`,
        TIME_APPROVE_REQUEST: `/timesheet-system/request-approval`,
        ADD_NOTES: (id) => `/timesheet-system/timesheet-notes/visitId/${id}`,
        DELETE_NOTES: (id) => `/timesheet-system/timesheet-notes/${id}`,
        TIMESHEET_REJECT: (id) => `/timesheet-system/reject-timesheet/${id}`,
        GET_NOTES: (id) => `/timesheet-system/timesheet-notes/visitId/${id}`,
        SEND_SMS: (id) => `/timesheet-system/send-sms/${id}`,
        SEND_MAIL: (id) => `/timesheet-system/send-mail/${id}`,
        SEND_PDF_MAIL: (id) => `/timesheet-system/send-pdf-mail/${id}`,
        MULTI_SEND_SMS: `/timesheet-system/send-multiple-sms`,
        CLEAR: (id) => `/timesheet-system/timesheet-clear/${id}`,
        PUSH_TO_HHA: (id) => `/timesheet-system/push-to-hha/${id}`,
        MARK_AS_COMPLETED: (id) => `/timesheet-system/mark-as-completed/${id}`,
        CHAT_VIEW: `/timesheet-system/chat/`,
        CHAT_SEND: `/timesheet-system/chat/sms-send`,
        GET_CHAT_MESSAGE_BY_ID: (id, id2) =>
          `timesheet-system/chat/s/${id}/${id2}`,
        AUDIT_LOG: (visitId) =>
          `/timesheet-system/visit-activity-log/visitId/${visitId}`,
      },
      REASON: {
        REASONS: `/timesheet-system/reasons`,
        REASON: `/timesheet-system/reason`,
        DELETE_REASON: (id) => `/timesheet-system/reason/${id}`,
        GET_BY_ID_REASON: (id) => `/timesheet-system/reason/${id}`,
        EDIT_REASON: (id) => `/timesheet-system/reason/${id}`,
      },
      CUSTOMIZATION: {
        UPDATE: `/timesheet-system/customization/save-customization`,
        UPDATE_OFFICES: `/timesheet-system/customization/update-offices-info`,
        UPDATE_AGENCIES: `/timesheet-system/customization/update-agency-info`,
        GET: `/timesheet-system/customization/get-customization`,
        GET_OFFICES: `/timesheet-system/customization/get-offices`,
        GET_AGENCIES: `/timesheet-system/customization/get-agencies`,
        GET_PATIENT_DOCUMENT_TYPES: (id) =>
          `/timesheet-system/customization/get-patient-document-types/${id}`,
      },
      NOTE_TEMPLATES: {
        GET: `/timesheet-system/notes-templates/templates`,
        GET_BY_ID: (id) => `/timesheet-system/notes-templates/template/${id}`,
        DELETE_BY_ID: (id) =>
          `/timesheet-system/notes-templates/template/${id}`,
        ADD: `/timesheet-system/notes-templates/create-template`,
        UPDATE: (id) => `/timesheet-system/notes-templates/template/${id}`,
      },
      CHAT_TEMPLATES: {
        GET: `/timesheet-system/chat-templates/templates`,
        GET_BY_ID: (id) => `/timesheet-system/chat-templates/template/${id}`,
        DELETE_BY_ID: (id) => `/timesheet-system/chat-templates/template/${id}`,
        ADD: `/timesheet-system/chat-templates/create-template`,
        UPDATE: (id) => `/timesheet-system/chat-templates/template/${id}`,
      },
      REQUEST_EDIT_TEMPLATES: {
        GET: `/timesheet-system/request-edit-templates/templates`,
        GET_BY_ID: (id) =>
          `/timesheet-system/request-edit-templates/template/${id}`,
        DELETE_BY_ID: (id) =>
          `/timesheet-system/request-edit-templates/template/${id}`,
        ADD: `/timesheet-system/request-edit-templates/create-template`,
        UPDATE: (id) =>
          `/timesheet-system/request-edit-templates/template/${id}`,
      },
      REJECT_TIMESHEET_TEMPLATES: {
        GET: `/timesheet-system/reject-timesheet-templates/templates`,
        GET_BY_ID: (id) =>
          `/timesheet-system/reject-timesheet-templates/template/${id}`,
        DELETE_BY_ID: (id) =>
          `/timesheet-system/reject-timesheet-templates/template/${id}`,
        ADD: `/timesheet-system/reject-timesheet-templates/create-template`,
        UPDATE: (id) =>
          `/timesheet-system/reject-timesheet-templates/template/${id}`,
      },
      AUTOJOBS: {
        GET: `/timesheet-system/auto-jobs/list`,
        GET_DESCIPLINE: `/timesheet-system/auto-jobs/getAllDiscipline`,
        UPDATE: `/timesheet-system/auto-jobs/update`,
      },
    },
    TICKETING: {
      DASHBOARD: {
        DASHBOARD_AR: `/ticketing-system/ticket/Awaiting-Resolution`,
        DASHBOARD_CU: `/ticketing-system/ticket/Category-And-User`,
        DASHBOARD_TICKET_OVERVIEW_CHART: `/ticketing-system/ticket/chart-data`,
      },
      SETUP_CATEGORY: {
        GET_CATEGORIES: `/ticketing-system/categories`,
        ADD_CATEGORIES: `/ticketing-system/categories/add`,
        DELETE_CATEGORIES: (id) => `/ticketing-system/categories/id/${id}`,
        GET_BY_ID_CATEGORIES: (id) => `/ticketing-system/categories/id/${id}`,
        EDIT_CATEGORIES: (id) => `/ticketing-system/categories/id/${id}`,
        GET_ROOT_CATEGORY: `ticketing-system/categories/parent-categories`,
      },
      SETUP_MAIL_CONFIG: {
        MAIL_CONFIG: `/ticketing-system/ticket/mail-config`,
        GET_MAIL_CONFIG: `/ticketing-system/ticket/get-mail-config`,
      },
      INCOMING_TICKET_EMAILS: {
        GET_TICKET_EMAILS: `/ticketing-system/ticket/fetch-emails`,
      },

      TICKETS: {
        GET_TICKETS_USERS: `/ticketing-system/ticket/users`,
        GET_AUDIT_TRAIL: (id) =>
          `/ticketing-system/ticket/activity-log/ticketId/${id}`,
        GET_ALL_USERS: `/ticketing-system/ticket/get-all-users`,
        GET_ASSIGN_USERS: "/ticketing-system/ticket/getTicketAssignUsers",
        TICKETS: `ticketing-system/ticket`,
        ADD_TICKETS: `/ticketing-system/ticket`,
        MY_TICKETS: `/ticketing-system/ticket/my-tickets`,
        UPDATE_TICKETS: (id) => `/ticketing-system/ticket/update/id/${id}`,
        TICKETS_METRICS: `/ticketing-system/ticket/dashboard`,
        TICKETS_CATEGORIES: `/ticketing-system/ticket/categories`,
        TICKETS_VIEW_BY_ID: (id) =>
          `/ticketing-system/ticket/view-ticket/id/${id}`,
        TICKETS_GET_BY_ID: (id) =>
          `/ticketing-system/ticket/get-ticket/id/${id}`,
        SEND_COMMENTS: (id) => `/ticketing-system/ticket/comment/id/${id}`,
        MERGE_TICKETS: `/ticketing-system/ticket/all`,
        ADD_MERGE_TICKETS: `/ticketing-system/ticket/merge`,
        SET_REMINDER: `/ticketing-system/ticket/set-reminder`,
        SET_REMINDER_GET_BY_ID: (id) =>
          `/ticketing-system/ticket/set-reminder/id/${id}`,
        DELETE_SET_REMINDER: (id) =>
          `/ticketing-system/ticket/set-reminder/id/${id}`,
        MARK_COMPLETE: `/ticketing-system/ticket/mark-complete`,
        MAIL_POST: (id) => `/ticketing-system/ticket/send-email/${id}`,
        ASSIGN_USER_BY_ID: (id) =>
          `/ticketing-system/ticket/get-assign-user/id/${id}`,
        DELETE_ASSIGN_USER: `/ticketing-system/ticket/delete-assign-user`,

        GET_ALL_ATTACHMENT: (id) =>
          `/ticketing-system/ticket/attachments/id/${id}`,
        VIEW_ATTACHMENT: `/image/getImage`,
        ASSIGN_USER_POST: (id) => `/ticketing-system/ticket/assign-user`,
        SEND_MAIL_LOG: (id) => `ticketing-system/ticket/send-mail-log/${id}`,

        GET_REFRESH_TOKEN: `/ticketing-system/ticket/get-ms-refresh-token`,
        TEST_GMAIL_CONNECTION: `/ticketing-system/ticket/test-gmail-connection`,
        GENERATE_AUTH_URL: `ticketing-system/ticket/generate-auth-url`,
        TOGGLE_CRON: `ticketing-system/ticket/toggle-outlook-cron`,
        LOGOUT_OUTLOOK_CONFIG: `/ticketing-system/ticket/logout-outlook-config`,
      },
      REPORTS: {
        TICKET_BY_CATEGORY: `/ticketing-system/reports/ticket-by-category`,
        TICKET_BY_USER: `/ticketing-system/reports/ticket-by-user`,
      },
    },
    NOTIFICATION: {
      NOTIFICATION_DASHBOARD: {
        GET_ALL_CARDS: `/notification-system/blasts/dashboard/get-dashboard-blast`,
        GET_RECIPIENT_TYPE: `/notification-system/blasts/dashboard/getRecipientType`,
        GET_DUE_ITEMS: `/notification-system/blasts/compliance/get-due-items`,
        GET_TOTAL_BLAST_CHART: `/notification-system/blasts/dashboard`,
        COMPLIACE_BLAST_COUNT: `/notification-system/blasts/dashboard/get-compliance-blast-count`,

        TIMESHEET_BLAST_LISTING: `/notification-system/blasts/dashboard/timesheet`,
        RECENT_ACTIVITY_LOG: `/notification-system/blasts/visit-activity-log`,
      },
      CHAT: {
        ADD_NEW_CONTACT: `/notification-system/chat/caregivers-and-patients`,
        GET_ALL_CONTACT: `/notification-system/chat/all-contacts`,
        POST_CONTACT: `/notification-system/chat/create-contact`,
        DOWNLOAD_IMG: (id) =>
          `notification-system/chat/secure-attachment/${id?.OrgId}/${id?.messageKey}`,
        GET_LANGUAGE: `/notification-system/chat/languages`,
        POST_MESSAGE: `/notification-system/chat/sms-send`,
        GET_MESSAGE_BY_NUMBER: (num) =>
          `/notification-system/chat/message/${num}`,
        GET_MESSAGE_BY_ID: (id) =>
          `/notification-system/chat/secure-message/${id?.orgId}/${id?.messageKey}`,
        PATCH_MESSAGE: `/notification-system/chat/mark-all-read`,
        GET_TEMPLATE: `/notification-system/chat/get-templates`,
      },

      TEMPLATE: {
        GET_ALL_TEMPLATE: `/notification-system/templates/filtered-templates`,
        EDIT_TEMPLATE: (id) => `/notification-system/templates/update/${id}`,
        DELETE_TEMPLATE: (id) => `/notification-system/templates/delete/${id}`,
        POST_TEMPLATE: `/notification-system/templates/templates-post`,
      },

      CAREGIVER_SMS_BLAST: {
        GET_ALL_BLAST: `notification-system/blasts/caregiver/sms/get-blasts`,
        GET_ALL_CAREGIVER: `notification-system/blasts/get-caregivers`,
        GET_LANGUAGE: `/notification-system/blasts/languages`,
        VIEW_BLAST_BY_ID: (id) =>
          `notification-system/blasts/caregiver/sms/view-blast/${id}`,
        ADD_NEW_BLAST: `notification-system/blasts/caregiver/sms/create`,
        DELETE_BLAST: (id) =>
          `/notification-system/blasts/caregiver/sms/delete/${id}`,
        GET_LANGUAGE_Filter: `notification-system/blasts/caregiver-languages`,
        BLAST_log: (id) =>
          `/notification-system/blasts/caregiver/sms/get-blast-history/${id}`,
        GET_EMPLOYMENT_TYPE_Filter: `notification-system/blasts/caregiver-employee-type`,
        GET_SECURE_MESSAGE_BY_ID: (id) =>
          `notification-system/blasts/secure-message/${id?.orgId}/${id?.messageKey}`,
        Copy_Blast_POST: (id) =>
          `/notification-system/blasts/caregiver/sms/copy-blast/${id}`,
        GET_ALL_Category: `/notification-system/blasts/get-categories`,
        PATCH_CREATE_BLAST: (id) =>
          `/notification-system/blasts/caregiver/sms/create-new-queue/${id}`,
        PATCH_START_BLAST: (id) =>
          `/notification-system/blasts/caregiver/sms/update-queue/${id}/start`,
        PATCH_STOP_BLAST: (id) =>
          `/notification-system/blasts/caregiver/sms/update-queue/${id}/stop`,
      },
      CAREGIVER_EMAIL_BLAST: {
        CAREGIVER_EMAIL_GET: `notification-system/blasts/caregiver/email/get-blasts`,
        ADD_NEW_BLAST_EMAIL: `notification-system/blasts/caregiver/email/create`,
        DELETE_BLAST_EMAIL: (id) =>
          `/notification-system/blasts/caregiver/email/delete/${id}`,
        VIEW_BLAST_EMAIL_BY_ID: (id) =>
          `notification-system/blasts/caregiver/email/view-blast/${id}`,
        Copy_Blast_EMAIL_POST: (id) =>
          `/notification-system/blasts/caregiver/email/copy-blast/${id}`,
        BLAST_EMAIL_lOG: (id) =>
          `/notification-system/blasts/caregiver/email/get-blast-history/${id}`,
        CREATE_BLAST_EMAIL: (id) =>
          `/notification-system/blasts/caregiver/email/create-new-queue/${id}`,
        START_BLAST_EMAIL: (id) =>
          `/notification-system/blasts/caregiver/email/update-queue/${id}/start`,
        STOP_BLAST_EMAIL: (id) =>
          `/notification-system/blasts/caregiver/email/update-queue/${id}/stop`,
      },
      PATIENTS_SMS_BLAST: {
        PATIENTS_SMS_GET: `notification-system/blasts/patient/sms/get-blasts`,
        GET_ALL_PATIENT: `notification-system/blasts/get-patients`,
        ADD_NEW_BLAST_PATIENT: `notification-system/blasts/patient/sms/create`,
        CREATE_PATIENT_SMS_CREATE_QUEUE: (id) =>
          `notification-system/blasts/patient/sms/create-new-queue/${id}`,
        CREATE_PATIENT_SMS_START_QUEUE: (id) =>
          `notification-system/blasts/patient/sms/update-queue/${id}/start`,
        CREATE_PATIENT_SMS_STOP_QUEUE: (id) =>
          `notification-system/blasts/patient/sms/update-queue/${id}/stop`,
        VIEW_PATIENT_SMS: (id) =>
          `notification-system/blasts/patient/sms/view-blast/${id}`,
        COPY_PATIENT_SMS: (id) =>
          `notification-system/blasts/patient/sms/copy-blast/${id}`,
        DELETE_PATIENT_SMS: (id) =>
          `notification-system/blasts/patient/sms/delete/${id}`,
        LOG_PATIENT_SMS: (id) =>
          `notification-system/blasts/patient/sms/get-blast-history/${id}`,
      },
      COMPLIANCE_SMS_BLAST: {
        COMPLIANCE_SMS_LIST: `/notification-system/blasts/compliance/sms/get-blasts`,
        COMPLIANCE_SMS_VIEW: (id) =>
          `/notification-system/blasts/compliance/sms/view-blast/${id}`,
        COMPLIANCE_SMS_LOG: (id) =>
          `/notification-system/blasts/compliance/sms/get-blast-history/${id}`,
        COMPLIANCE_SMS_GET_CAREGIVERS: `/notification-system/blasts/compliance/get-caregivers`,
        COMPLIANCE_SMS_CREATE: `/notification-system/blasts/compliance/sms/create`,
        COMPLIANCE_SMS_CREATE_NEW_QUEUE: (id) =>
          `/notification-system/blasts/compliance/sms/create-new-queue/${id}`,
        COMPLIANCE_SMS_START_QUEUE: (id) =>
          `/notification-system/blasts/compliance/sms/update-queue/${id}/start`,
        COMPLIANCE_SMS_STOP_QUEUE: (id) =>
          `/notification-system/blasts/compliance/sms/update-queue/${id}/stop`,
        COMPLIANCE_SMS_COPY: (id) =>
          `/notification-system/blasts/compliance/sms/copy-blast/${id}`,
        COMPLIANCE_SMS_DELETE: (id) =>
          `/notification-system/blasts/compliance/sms/delete/${id}`,
        DUE_COMPLIANCE_ITEMS: `/notification-system/blasts/compliance/get-due-items`,
      },
      TIMESHEET_SMS_BLAST: {
        TIMESHEET_SMS_LIST: `/notification-system/blasts/timesheet/sms/get-blasts`,
        TIMESHEET_SMS_VIEW: (id) =>
          `/notification-system/blasts/timesheet/sms/view-blast/${id}`,
        TIMESHEET_SMS_LOG: (id) =>
          `/notification-system/blasts/timesheet/sms/get-blast-history/${id}`,
        TIMESHEET_SMS_GET_CAREGIVERS: `/notification-system/blasts/timesheet/get-caregivers`,
        TIMESHEET_SMS_CREATE: `/notification-system/blasts/timesheet/sms/create`,
        TIMESHEET_SMS_CREATE_NEW_QUEUE: (id) =>
          `/notification-system/blasts/timesheet/sms/create-new-queue/${id}`,
        TIMESHEET_SMS_START_QUEUE: (id) =>
          `/notification-system/blasts/timesheet/sms/update-queue/${id}/start`,
        TIMESHEET_SMS_STOP_QUEUE: (id) =>
          `/notification-system/blasts/timesheet/sms/update-queue/${id}/stop`,
        TIMESHEET_SMS_COPY: (id) =>
          `/notification-system/blasts/timesheet/sms/copy-blast/${id}`,
        TIMESHEET_SMS_DELETE: (id) =>
          `/notification-system/blasts/timesheet/sms/delete/${id}`,
      },
      SETUP_QUEUES: {
        GET_ALL_QUEUES: `/notification-system/queue/list`,

        DELETE_QUEUES: (id) => `/notification-system/queue/delete/queue/${id}`,
        QUEUES_LOG: (id) =>
          `/notification-system/queue/get-blast-history/${id}`,
        QUEUE_STOP: (id) =>
          `/notification-system/queue/update-queue/${id}/stop`,
      },
      NOTIFICATION_CATEGORIES: {
        GET_ALL_CATEGORIES: `/notification-system/category/get-categories`,
        PUT_CATEGORIES: (id) =>
          `/notification-system/category/update-category/${id}`,
        POST_CATEGORIES: `/notification-system/category/create-categories`,
        DELETE_CATEGORIES: (id) =>
          `/notification-system/category/delete-category/${id}`,
      },
    },
    AIWORKFLOWAGENT: {
      COMPLIANCE_MANAGEMENT: {
        DASHBOARD: {
          COMPLIANCE_DASHBOARD: `/ai-workflow-agent/compliance/dashboard`,
          DASHBOARD_RECENT_CALL_ACTIVITY: `ai-workflow-agent/compliance/dashboard-recent-call-activity`,
          DASHBOARD_UPCOMING_DEADLINES: `ai-workflow-agent/compliance/dashboard-upcoming-deadline-cargivers`,
          TOTAL_MINUTES: `/credits/total-minutes`,
        },
        CALLCONFIGURATION: {
          GET_CALL_CONFIGURATION: `/ai-workflow-agent/compliance/call-configuration/list`,
          GET_CALL_CONFIGURATION_BY_ID: (id) =>
            `/ai-workflow-agent/compliance/call-configuration/id/${id}`,
          UPDATE_CALL_CONFIGURATION_STATUS: `/ai-workflow-agent/compliance/call-configuration/update/status`,
          UPDATE_CALL_CONFIGURATION_INFO: `/ai-workflow-agent/compliance/call-configuration/update/info`,
        },
        CALL_LOGS: {
          GET_CALL_LOGS: `/ai-workflow-agent/compliance/call-logs/list`,
          EXPORT_CALL_LOGS: `/ai-workflow-agent/compliance/export-call-logs`,
          GET_CALL_LOGS_HISTORY: (id) =>
            `/ai-workflow-agent/compliance/call-logs/${id}`,
        },
        MESSAGING_LOGS: {
          GET_MESSAGING_LOGS: `/ai-workflow-agent/compliance/message-logs/list`,
          EXPORT_MESSAGING_LOGS: `/ai-workflow-agent/compliance/export-message-logs`,
        },
      },
      CREDITS: {
        GET_CREDIT_INFO: `/credits/info`,
        POST_ALERT_SETTINGS: `/credits/alert-settings`,
        PURCHASE_CREDITS: `/credits/purchase-credit`,
        UPDATE_CALL_CONFIGURATION_INFO: `/ai-workflow-agent/compliance/call-configuration/update/info`,
      },
    },
    SETUP: {
      ADD_FORM_BUILDER: `/setup-form/create`,
      FORM_LIST: `/setup-form/list`,
    },
    AI_REPORT: {
      CHATS_FOLDER: `/ai-chat/report/getfolders`,
      CHATS_FOLDER_DROPDOWN: `/ai-chat/report/getallfolders`,
      SEND_MESSAGE: (id) => `/ai-chat/report/create?chatId=${id}`,
      DELETE_CHAT: (id) => `/ai-chat/report/deletechat/${id}`,
      RENAME_CHAT: (id) => `/ai-chat/report/update-conversation/${id}`,
      GET_CHAT_BY_ID: (id) => `/ai-chat/report/getconversation/${id}`,
      SAVE_CHAT_FOLDER: `/ai-chat/report/createorupdatefolder`,
      DELETE_CHAT_FOLDER: (id) => `/ai-chat/report/deletefolder/${id}`,
      DOWNLOAD_DATA: (id, chatId) =>
        `/ai-chat/report/download/data?id=${id}&chatId=${chatId}`,
    },
    AI_STAFFING_AGENT: {
      CAREGIVER_LIST: `/ai-staffing-agent/get-caregivers`,
      INTERESTED_CAREGIVER_LIST: `/ai-staffing-agent/get-interested-caregivers`,
      PENDING_PLACEMENT_LIST: `/ai-staffing-agent/get-pending-placements`,
      CAREGIVER_LANGUAGES: `/ai-staffing-agent/languages`,
      PATIENT_LIST: `/ai-staffing-agent/get-patients`,
      CREATE_SETUP: `/ai-staffing-agent/setup`,
      GET_SETUP: `/ai-staffing-agent/setup`,
      HHA_LOOKUP: `/ai-staffing-agent/hha-lookup`,
      GET_CARDS: `ai-staffing-agent/get-counts`,
      GET_PATIENTS_BY_CALENDAR: `ai-staffing-agent/patients-visits`,
      GET_CAREGIVERS_BY_CALENDAR: `ai-staffing-agent/caregivers-visits`,
      GET_CAREGIVERS_CARDS: `ai-staffing-agent/get-caregivers-card`,
      GET_CAREGIVERS_CALL_LOGS: `/ai-staffing-agent/get-call-logs`,
      GET_CAREGIVERS_TEXT_LOGS: `/ai-staffing-agent/get-text-logs`,
      CAREGIVER_MESSAGES: `/ai-staffing-agent/send-message`,
      GET_COORDINATORS: `/ai-staffing-agent/get-cordinates`,
      GET_COORDINATORS_FILL_MASTER: `/ai-staffing-agent/get-cordinates-fill-master`,
      GET_FILL_SPECIFIC_SHIFT: `/ai-staffing-agent/get-fill-specific-shift`,
      GET_FILL_MASTER_WEEK: `/ai-staffing-agent/get-caregivers-by-fill-master`,
      GET_FILL_MASTER_WEEK_SCHEDULE: `/ai-staffing-agent/get-master-week-schedule`,
      GET_CAREGIVERS_BY_SHIFT: `/ai-staffing-agent/get-caregivers-by-shift`,
      GET_EMPLOYMENT_TYPE: `/ai-staffing-agent/get-employment-type`,
      GET_PATIENTS_BY_ID: `/ai-staffing-agent/get-patients/coordinator`,
      GET_PATIENTS_FILL_MASTER_BY_ID: `/ai-staffing-agent/get-patients-fill-master/coordinator`,
      GET_SECURE_MESSAGE: ({ orgId, messageKey }) =>
        `/ai-staffing-agent/get-secure-message/${orgId}/${messageKey}`,
      GET_INTEREST_LINK: ({ orgId, messageKey }) =>
        `/ai-staffing-agent/interest-link/${orgId}/${messageKey}`,
      GET_SCHEDULE_SHIFT: ({ orgId, messageKey }) =>
        `/ai-staffing-agent/get-visit-info/${orgId}/${messageKey}`,
      POST_INTEREST_LINK: ({ orgId, messageKey }) =>
        `/ai-staffing-agent/update-interest/${orgId}/${messageKey}`,
      POST_SCHEDULE_SHIFT: ({ orgId, messageKey }) =>
        `/ai-staffing-agent/update-visit-info/${orgId}/${messageKey}`,
      POST_ASSIGN_TO_CASE: () =>
        `/ai-staffing-agent/assign-case`,
      LOGS: {
        GET_LOGS: `ai-staffing-agent/logs`,
        GET_LOGS_BY_ID: `/ai-staffing-agent/logs/get-logs-details`,
        GET_PENDING_PLACEMENTS: `/ai-staffing-agent/get-pending-placements`,
        DELETE_LOGS: (id) =>
          `/ai-staffing-agent/logs/delete-logs-details/${id}`,
      },
    },
  },
};

export default API_ENDPOINTS;
