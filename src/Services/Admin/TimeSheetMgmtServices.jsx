import { del, get, post, put } from "../ApiBase";
import API_ENDPOINTS from "../ApiEndPoints";

// ReviewNotes:-P1- API method name should include action name

// Timesheet Management Dashboard
export const GetTimesheetDashoardAPI = () =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.BASE);
export const GetTimeSheetByCoordinatorAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.COORDINATORS, data);
export const GetTimeSheetCoordinatorChartAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.COORDINATORS_CHART, data);
export const GetTimeSheetDisciplineChartAPI = () =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.DISCIPLINE_CHART);
export const GetTimeSheetCaregiversMostAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.MOST_CAREGIVER, data);
export const GetTimeSheetCaregiversMostExcelAPI = () =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.MOST_CAREGIVER_EXCEL,
    {},
    {},
    "blob"
  );
export const GetVisitsPastTimelyFilingAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.VISITS_PAST_TIMELY_FILING, data);
export const GetVisitsPastTimelyFilingExcelAPI = () =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.VISIT_PAST_TIMELY_FILING_EXCEL,
    {},
    {},
    "blob"
  );
export const GetCaregiversIncompleteAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.INCOMPLETE_CAREGIVERS, data);
export const GetCaregiversIncompleteExcelAPI = () =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.CAREGIVER_INCOMPLETE_EXCEL,
    {},
    {},
    "blob"
  );
export const GetTimesheetEditReqAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.GET_EDIT_REQUEST, data);

export const TimesheetEditReqExcelAPI = () =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.DASHBOARD.EDIT_REQ_EXCEL, {}, {}, "blob");
//  Digital Timesheet Management
export const GetTimesheetAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.BASE, data);
export const GetTimesheetFilterAPI = () =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.FILTERS);
export const GetOrgLogoAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.LOGO(id));
export const GetTimeSheetSingleVisitAPI = (params, headers = {}) =>
  get(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.SINGLE_VISIT,
    params,
    headers
  );
export const GetTimeSheetGroupVisitAPI = (headers = {}) =>
  get(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.GROUP_VISIT,
    {},
    headers
  );
export const GetGroupTimesheetAPI = (id, headers = {}) =>
  get(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.GROUP_TIMESHEET(id),
    {},
    headers
  );
export const GetSingleTimesheetAPI = (id, searchParams, headers = {}) =>
  get(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.SINGLE_TIMESHEET(id),
    searchParams,
    headers
  );

export const GetTimesheetViewAPI = (id, data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.VIEW(id), data);
export const GetAuditLogDataAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.AUDIT_LOG(id));
export const TimeSheetMgmtSendViaEmailSMSAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.SEND_VIA_EMAIL_SMS,
    data
  );
export const TimeSheetMgmtExportAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.EXPORT,
    data,
    {},
    "blob"
  );
export const GetBulkPrintDataAPI = (updateData) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.BULK_EXPORT, updateData);
export const PostTimesheetViewStoreAPI = (id, formData, headers = {}) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.VIEW_STORE(id),
    formData,
    headers
  );
export const PostTimesheetGroupStoreAPI = (id, formData, headers = {}) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.GROUP_TIMESHEET_STORE(id),
    formData,
    headers
  );
export const PostTimesheetViewEditReqAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.TIME_EDIT_REQUEST,
    data
  );
export const PostTimesheetSingleEditReqAPI = (data, headers = {}) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.SINGLE_EDIT_REQUEST,
    data,
    headers
  );
export const PostTimesheetGroupEditReqAPI = (data, headers) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.GROUP_EDIT_REQUEST,
    data,
    headers
  );
export const PostTimesheetApprovalReqAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.TIME_APPROVE_REQUEST,
    data
  );
export const TimesheetAddNotesAPI = (data) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.ADD_NOTES(data?.VisitId),
    { Notes: data?.Notes, TemplateId: data?.TemplateId }
  );
export const TimesheetDeleteNotesAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.DELETE_NOTES(id));
export const TimesheetGetNotesAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.GET_NOTES(id));
export const GetTimesheetChatViewByIdAPI = (id, id2) =>
  get(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.GET_CHAT_MESSAGE_BY_ID(
      id,
      id2
    )
  );

export const TimesheetRejectReasonAPI = (id, data) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.TIMESHEET_REJECT(id),
    data
  );
export const PostTimeSheetMgmtSendSMSAPI = (id, formData) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.SEND_SMS(id), formData);
export const PostTimeSheetMgmtSendMailAPI = (id, formData) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.SEND_MAIL(id),
    formData
  );
export const PostTimeSheetMgmtSendPDFMailAPI = (id, formData) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.SEND_PDF_MAIL(id),
    formData
  );
export const PostTimeSheetMgmtMultiSendSMSAPI = (formData) =>
  post(
    API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.MULTI_SEND_SMS,
    formData
  );
export const DeleteTimeSheetMgmtClearAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.CLEAR(id));
export const PostTimeSheetMgmtHHAPushAPI = (id) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.PUSH_TO_HHA(id));
export const TimeSheetMgmtMarkAsCompleteAPI = (id) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.MARK_AS_COMPLETED(id));
export const GetTimesheetChatViewAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.CHAT_VIEW, data);
export const PostTimeSheetMgmtChatSendAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.DIGITAL_TIMESHEET.CHAT_SEND, data);

// Timesheet Reason
export const GetTimesheetReasonAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.REASON.REASONS, data);
export const PostTimeSheetMgmtReasonsAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.REASON.REASON, data);
export const DeleteTimeSheetMgmtReasonsAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TIME_SHEET.REASON.DELETE_REASON(id));
export const GetTimeSheetMgmtReasonByIdAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.REASON.GET_BY_ID_REASON(id));
export const EditTimeSheetMgmtReasonAPI = (id, data) =>
  put(API_ENDPOINTS.ADMIN.TIME_SHEET.REASON.EDIT_REASON(id), data);

//  Timesheet Customization
export const AddUpdateCutomizationAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.CUSTOMIZATION.UPDATE, data);
export const AddUpdateCutomizationOfficesAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.CUSTOMIZATION.UPDATE_OFFICES, data);
export const AddUpdateCutomizationAgenciesAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.CUSTOMIZATION.UPDATE_AGENCIES, data);
export const GetPatientDocumentTypesAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.CUSTOMIZATION.GET_PATIENT_DOCUMENT_TYPES(id));
export const GetCustomizationOfficesAPI = () =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.CUSTOMIZATION.GET_OFFICES);
export const GetCustomizationAgenciesAPI = () =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.CUSTOMIZATION.GET_AGENCIES);
export const GetCustomizationAPI = () =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.CUSTOMIZATION.GET);
export const GetNoteTemplatesAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.NOTE_TEMPLATES.GET, data);
export const GetByIdNoteTemplatesAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.NOTE_TEMPLATES.GET_BY_ID(id));
export const DeleteNoteTemplatesAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TIME_SHEET.NOTE_TEMPLATES.DELETE_BY_ID(id));
export const AddNoteTemplatesAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.NOTE_TEMPLATES.ADD, data);
export const UpdateNoteTemplatesAPI = (id, data) =>
  put(API_ENDPOINTS.ADMIN.TIME_SHEET.NOTE_TEMPLATES.UPDATE(id), data);
export const GetChatTemplatesAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.CHAT_TEMPLATES.GET, data);
export const GetByIdChatTemplatesAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.CHAT_TEMPLATES.GET_BY_ID(id));
export const DeleteChatTemplatesAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TIME_SHEET.CHAT_TEMPLATES.DELETE_BY_ID(id));
export const AddChatTemplatesAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.CHAT_TEMPLATES.ADD, data);
export const UpdateChatTemplatesAPI = (id, data) =>
  put(API_ENDPOINTS.ADMIN.TIME_SHEET.CHAT_TEMPLATES.UPDATE(id), data);
export const GetRequestEditTemplatesAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.REQUEST_EDIT_TEMPLATES.GET, data);
export const GetByIdRequestEditTemplatesAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.REQUEST_EDIT_TEMPLATES.GET_BY_ID(id));
export const DeleteRequestEditTemplatesAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TIME_SHEET.REQUEST_EDIT_TEMPLATES.DELETE_BY_ID(id));
export const AddRequestEditTemplatesAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.REQUEST_EDIT_TEMPLATES.ADD, data);
export const UpdateRequestEditTemplatesAPI = (id, data) =>
  put(API_ENDPOINTS.ADMIN.TIME_SHEET.REQUEST_EDIT_TEMPLATES.UPDATE(id), data);
export const GetRejectTimesheetTemplatesAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.REJECT_TIMESHEET_TEMPLATES.GET, data);
export const GetByIdRejectTimesheetTemplatesAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.REJECT_TIMESHEET_TEMPLATES.GET_BY_ID(id));
export const DeleteRejectTimesheetTemplatesAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TIME_SHEET.REJECT_TIMESHEET_TEMPLATES.DELETE_BY_ID(id));
export const AddRejectTimesheetTemplatesAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.REJECT_TIMESHEET_TEMPLATES.ADD, data);
export const UpdateRejectTimesheetTemplatesAPI = (id, data) =>
  put(API_ENDPOINTS.ADMIN.TIME_SHEET.REJECT_TIMESHEET_TEMPLATES.UPDATE(id), data);

export const GetAutoJobsAPI = () =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.AUTOJOBS.GET);
export const GetDesciplineAPI = () =>
  get(API_ENDPOINTS.ADMIN.TIME_SHEET.AUTOJOBS.GET_DESCIPLINE);

export const UpdateAutoJobsAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TIME_SHEET.AUTOJOBS.UPDATE, data);
