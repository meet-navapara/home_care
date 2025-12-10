import { del, get, patch, post, put } from "../ApiBase";
import API_ENDPOINTS from "../ApiEndPoints";

// Ticketing Dashboard
export const DashboardARAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.DASHBOARD.DASHBOARD_AR, data);
export const DashboardCUAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.DASHBOARD.DASHBOARD_CU, data);
export const TicketsOverviewChartDataAPI = () =>
  get(API_ENDPOINTS.ADMIN.TICKETING.DASHBOARD.DASHBOARD_TICKET_OVERVIEW_CHART);

// ticketing system tickets
export const TicketingSystemTicketsAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.TICKETS, data);

export const AddTicketAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.ADD_TICKETS, data);
export const EditTicketAPI = (id, data) =>
  put(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.UPDATE_TICKETS(id), data);
export const TicketsViewByIdAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.TICKETS_VIEW_BY_ID(id));
export const TicketsGetByIdAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.TICKETS_GET_BY_ID(id));
export const TicketsMetricsDataAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.TICKETS_METRICS, data);
export const SendCommentAPI = (id, data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.SEND_COMMENTS(id), data);
export const TicketsAddCategoriessAPI = (params) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.TICKETS_CATEGORIES, params);
export const GetAuditTrailAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.GET_AUDIT_TRAIL(id));
export const TicketsUserAPI = (params) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.GET_TICKETS_USERS, params);
export const TicketsAllUserAPI = () =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.GET_ALL_USERS);
export const MergeTicketsAPI = () =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.MERGE_TICKETS);
export const AddMergeTicketsAPI = (data) =>
  put(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.ADD_MERGE_TICKETS, data);
export const TicketSendMailAPI = (id, data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.MAIL_POST(id), data);
export const TicketsAssignUserByIdAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.ASSIGN_USER_BY_ID(id));
export const SetReminderAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.SET_REMINDER, data);
export const MarkCompleteAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.MARK_COMPLETE, data);
export const SetReminderGetByIdAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.SET_REMINDER_GET_BY_ID(id));
export const DeleteSetReminderAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.DELETE_SET_REMINDER(id));
export const TicketAttachmentAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.GET_ALL_ATTACHMENT(id));
export const ViewTicketAttachmentAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.VIEW_ATTACHMENT, data);
export const AssignUserPostByIdAPI = (id, data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.ASSIGN_USER_POST(id), data);
export const AssignUserDeleteByIdAPI = (data) =>
  del(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.DELETE_ASSIGN_USER, data);

export const TicketingSystemSendMailLogAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.SEND_MAIL_LOG(id));

export const LogoutOutlookConfigAPI = (data) =>
  del(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.LOGOUT_OUTLOOK_CONFIG, data);
export const GenerateAuthUrlAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.GENERATE_AUTH_URL, data);
export const ToggleCronAPI = (data) =>
  patch(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.TOGGLE_CRON, data);
export const RefreshTokenAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.GET_REFRESH_TOKEN, { data });
export const TestConnectionAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.TEST_GMAIL_CONNECTION, data);

// Ticketing My Tickets
export const MyTicketsAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.MY_TICKETS, data);

// Ticketing Setup Categories
export const TicketingSetupCategoriesAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.SETUP_CATEGORY.GET_CATEGORIES, data);
export const GetAssignedUsersAPI = () =>
  get(API_ENDPOINTS.ADMIN.TICKETING.TICKETS.GET_ASSIGN_USERS);
export const AddTicketingSetupCategoriesAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.SETUP_CATEGORY.ADD_CATEGORIES, data);
export const DeleteTicketingSetupCategoriesAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.TICKETING.SETUP_CATEGORY.DELETE_CATEGORIES(id));
export const GetTicketingSystemByIdAPI = (id) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.SETUP_CATEGORY.GET_BY_ID_CATEGORIES(id));
export const EditTicketingSetupCategoriesAPI = (id, data) =>
  put(API_ENDPOINTS.ADMIN.TICKETING.SETUP_CATEGORY.EDIT_CATEGORIES(id), data);
export const TicketingCategoriesDropdownAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.SETUP_CATEGORY.GET_ROOT_CATEGORY, data);

// Ticketing system Reports TicketsByCategories
export const TicketByCategoriesAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.REPORTS.TICKET_BY_CATEGORY, data);

// Ticketing system Reports TicketsByCategories
export const TicketByUsersAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.TICKETING.REPORTS.TICKET_BY_USER, data);
export const SubmitMailConfigAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.TICKETING.SETUP_MAIL_CONFIG.MAIL_CONFIG, data);
export const GetMailConfigAPI = () =>
  get(API_ENDPOINTS.ADMIN.TICKETING.SETUP_MAIL_CONFIG.GET_MAIL_CONFIG);
export const GetIncomingTicketEmailsAPI = (page) =>
  get(
    API_ENDPOINTS.ADMIN.TICKETING.INCOMING_TICKET_EMAILS.GET_TICKET_EMAILS,
    page
  );
