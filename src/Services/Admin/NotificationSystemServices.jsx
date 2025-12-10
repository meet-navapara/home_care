import { del, get, patch, post, put } from "../ApiBase";
import API_ENDPOINTS from "../ApiEndPoints";

//Notification system chat module
export const AddNewContactDropdownAPI = (value) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.ADD_NEW_CONTACT, value);
export const ContactAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.GET_ALL_CONTACT, data);
export const PostContactAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.POST_CONTACT, data);
export const DownloadImgAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.DOWNLOAD_IMG(data));
export const AllLanguageAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.GET_LANGUAGE, data);
export const PostMessageAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.POST_MESSAGE, data);
export const GetMessageByNumberAPI = (num) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.GET_MESSAGE_BY_NUMBER(num));
export const GetMessageByIdAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.GET_MESSAGE_BY_ID(id));
export const MarkAllReadMessageAPI = () =>
  patch(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.PATCH_MESSAGE);
export const TemplateAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CHAT.GET_TEMPLATE, data);

// notification system template module

export const TemplateListingAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.TEMPLATE.GET_ALL_TEMPLATE, data);
export const EditTemplateAPI = (id, data) =>
  put(API_ENDPOINTS.ADMIN.NOTIFICATION.TEMPLATE.EDIT_TEMPLATE(id), data);
export const DeleteTemplateAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.NOTIFICATION.TEMPLATE.DELETE_TEMPLATE(id));
export const PostTemplateAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.NOTIFICATION.TEMPLATE.POST_TEMPLATE, data);

// notification system caregiver sms blast tab

export const CaregiverSmsBlastListingAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.GET_ALL_BLAST, data);
export const AddBlastListingAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.GET_ALL_CAREGIVER,
    data
  );
export const AllLanguageAddAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.GET_LANGUAGE, data);
export const BlastViewByIdAPI = (id) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.VIEW_BLAST_BY_ID(id)
  );
export const PostBlastAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.ADD_NEW_BLAST,
    data
  );
export const DeleteBlastAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.DELETE_BLAST(id));
export const AllLanguageFilterAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.GET_LANGUAGE_Filter,
    data
  );
export const BlastLogViewByIdAPI = (id, params = {}) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.BLAST_log(id),
    params
  );
export const AllEmploymentFilterAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST
      .GET_EMPLOYMENT_TYPE_Filter,
    data
  );
export const GetSecureMessageByIdAPI = (id) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.GET_SECURE_MESSAGE_BY_ID(
      id
    )
  );
export const CopyBlastPostByIdAPI = (id) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.Copy_Blast_POST(id)
  );
export const AllCategoryDropdownAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.GET_ALL_Category,
    data
  );
export const CreateQueueBlast = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.PATCH_CREATE_BLAST(id),
    data
  );
export const UpdateStartBlast = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.PATCH_START_BLAST(id),
    data
  );
export const UpdateStopBlast = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_SMS_BLAST.PATCH_STOP_BLAST(id),
    data
  );

// caregiver email blast

export const CaregiverEmailBlastListingAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.CAREGIVER_EMAIL_GET,
    data
  );
export const PostBlastEmailAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.ADD_NEW_BLAST_EMAIL,
    data
  );
export const DeleteBlastEmailAPI = (id) =>
  del(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.DELETE_BLAST_EMAIL(
      id
    )
  );
export const BlastViewEmailByIdAPI = (id) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.VIEW_BLAST_EMAIL_BY_ID(
      id
    )
  );
export const CopyBlastEmailPostByIdAPI = (id) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.Copy_Blast_EMAIL_POST(
      id
    )
  );
export const BlastLogEmailViewByIdAPI = (id, params = {}) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.BLAST_EMAIL_lOG(id),
    params
  );
export const CreateQueueBlastEmail = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.CREATE_BLAST_EMAIL(
      id
    ),
    data
  );
export const UpdateStartBlastEmail = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.START_BLAST_EMAIL(
      id
    ),
    data
  );
export const UpdateStopBlastEmail = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.CAREGIVER_EMAIL_BLAST.STOP_BLAST_EMAIL(id),
    data
  );

// patients sms blast

export const PatientSmsBlastAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.PATIENTS_SMS_GET,
    data
  );
export const AddBlastListingPatientAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.GET_ALL_PATIENT,
    data
  );
export const PostBlastPatientAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.ADD_NEW_BLAST_PATIENT,
    data
  );
export const CreatePatientSMSCreateQueueAPIAPI = (id) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.CREATE_PATIENT_SMS_CREATE_QUEUE(
      id
    )
  );
export const CreatePatientSMSStartQueueAPI = (id) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.CREATE_PATIENT_SMS_START_QUEUE(
      id
    )
  );
export const CreatePatientSMSStopQueueAPI = (id) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.CREATE_PATIENT_SMS_STOP_QUEUE(
      id
    )
  );
export const ViewPatientSMSAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.VIEW_PATIENT_SMS(id));

export const CopyPatientSMSAPI = (id) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.COPY_PATIENT_SMS(id)
  );
export const DeletePatientSMSAPI = (id) =>
  del(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.DELETE_PATIENT_SMS(id)
  );
export const LogPatientSMSAPI = (id, params) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.PATIENTS_SMS_BLAST.LOG_PATIENT_SMS(id),
    params
  );
// notification system categories

export const NotificationCategoriesAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_CATEGORIES.GET_ALL_CATEGORIES,
    data
  );
export const UpdateCategories = (id, data) =>
  put(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_CATEGORIES.PUT_CATEGORIES(id),
    data
  );
export const PostCategoriesAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_CATEGORIES.POST_CATEGORIES,
    data
  );
export const DeleteCategoriesAPI = (id) =>
  del(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_CATEGORIES.DELETE_CATEGORIES(
      id
    )
  );

// notification system dashboard

export const NotificationDashboardCardAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_DASHBOARD.GET_ALL_CARDS,
    data
  );
export const RecipientTypeAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_DASHBOARD.GET_RECIPIENT_TYPE,
    data
  );
export const DueItemsAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_DASHBOARD.GET_DUE_ITEMS,
    data
  );

export const TotalBlastChartAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_DASHBOARD
      .GET_TOTAL_BLAST_CHART,
    data
  );
export const TimesheetBlastChartAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_DASHBOARD
      .TIMESHEET_BLAST_LISTING,
    data
  );
export const RecentActivityLogAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_DASHBOARD.RECENT_ACTIVITY_LOG,
    data
  );
export const ComplianceBlastCountAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.NOTIFICATION_DASHBOARD
      .COMPLIACE_BLAST_COUNT,
    data
  );

// Compliance SMS Blast Module
export const ComplianceSMSListAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_LIST,
    data
  );
export const ComplianceSMSViewAPI = (id) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_VIEW(
      id
    )
  );
export const ComplianceSMSLogAPI = (id, params) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_LOG(
      id
    ),
    params
  );
export const ComplianceSMSGetCaregiversAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST
      .COMPLIANCE_SMS_GET_CAREGIVERS,
    data
  );
export const ComplianceSMSCreateAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_CREATE,
    data
  );
export const ComplianceSMSCreateNewQueueAPI = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_CREATE_NEW_QUEUE(
      id
    ),
    data
  );
export const ComplianceSMSStartQueueAPI = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_START_QUEUE(
      id
    ),
    data
  );
export const ComplianceSMSStopQueueAPI = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_STOP_QUEUE(
      id
    ),
    data
  );
export const ComplianceSMSCopyAPI = (id, data) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_COPY(
      id
    ),
    data
  );
export const ComplianceSMSDeleteAPI = (id, data) =>
  del(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.COMPLIANCE_SMS_DELETE(
      id
    ),
    data
  );
export const DueComplianceItemsAPI = () =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.COMPLIANCE_SMS_BLAST.DUE_COMPLIANCE_ITEMS
  );

// Timesheet SMS Blast Module
export const TimesheetSMSListAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_LIST,
    data
  );
export const TimesheetSMSViewAPI = (id) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_VIEW(id)
  );
export const TimesheetSMSLogAPI = (id, params) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_LOG(id),
    params
  );
export const TimesheetSMSGetCaregiversAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST
      .TIMESHEET_SMS_GET_CAREGIVERS,
    data
  );
export const TimesheetSMSCreateAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_CREATE,
    data
  );
export const TimesheetSMSCreateNewQueueAPI = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_CREATE_NEW_QUEUE(
      id
    ),
    data
  );
export const TimesheetSMSStartQueueAPI = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_START_QUEUE(
      id
    ),
    data
  );
export const TimesheetSMSStopQueueAPI = (id, data) =>
  patch(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_STOP_QUEUE(
      id
    ),
    data
  );

export const TimesheetSMSCopyAPI = (id, data) =>
  post(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_COPY(id),
    data
  );
export const TimesheetSMSDeleteAPI = (id, data) =>
  del(
    API_ENDPOINTS.ADMIN.NOTIFICATION.TIMESHEET_SMS_BLAST.TIMESHEET_SMS_DELETE(
      id
    ),
    data
  );

// Setup Queues
export const GetQueuesAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.SETUP_QUEUES.GET_ALL_QUEUES, data);
export const QueuesDeleteAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.NOTIFICATION.SETUP_QUEUES.DELETE_QUEUES(id));
export const QueuesLogAPI = (id, params) =>
  get(API_ENDPOINTS.ADMIN.NOTIFICATION.SETUP_QUEUES.QUEUES_LOG(id), params);
export const QueuesStopAPI = (id, data) =>
  patch(API_ENDPOINTS.ADMIN.NOTIFICATION.SETUP_QUEUES.QUEUE_STOP(id), data);
