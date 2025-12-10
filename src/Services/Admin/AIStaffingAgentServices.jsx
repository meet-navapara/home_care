import { del, get, patch, post } from "../ApiBase";
import API_ENDPOINTS from "../ApiEndPoints";

export const GetPatientListAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.PATIENT_LIST, data);
export const GetCaregiverListAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.CAREGIVER_LIST, data);
export const GetInterestedCaregiverListAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.INTERESTED_CAREGIVER_LIST, data);
export const GetPendingPlacementListAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.PENDING_PLACEMENT_LIST, data);
export const AiStaffingSetupAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.CREATE_SETUP, data);

export const HhaLookupAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.HHA_LOOKUP, data);

export const SetUpGetAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_SETUP, data);

export const GetCardsAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_CARDS, data);

export const GetPatientsByCalendarAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_PATIENTS_BY_CALENDAR, data);

export const GetCaregiversByCalendarAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_CAREGIVERS_BY_CALENDAR, data);

export const GetCaregiverByCalendarAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_CAREGIVERS_CARDS, data);

export const GetCaregiverCallLogsAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_CAREGIVERS_CALL_LOGS, data);

export const GetCaregiverTextLogsAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_CAREGIVERS_TEXT_LOGS, data);
export const GetLogsAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.LOGS.GET_LOGS, data);
export const GetLogsByIdAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.LOGS.GET_LOGS_BY_ID, data);
export const GetPlacementByIdAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.LOGS.GET_PENDING_PLACEMENTS, data);

export const DeleteLogAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.LOGS.DELETE_LOGS(id));

export const CaregiverMessagesAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.CAREGIVER_MESSAGES, data);

export const CaregiverInterestlinkAPI = (params, data) =>
  post(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.POST_INTEREST_LINK(params), data);

export const CaregiverScheduleShiftAPI = (params, data) =>
  post(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.POST_SCHEDULE_SHIFT(params), data);

export const AssignToCaseAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.POST_ASSIGN_TO_CASE,data);

export const GetCaregiverLanguagesAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.CAREGIVER_LANGUAGES, data);

export const GetCordinatorsAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_COORDINATORS, data);

export const GetCordinatorsFillMasterAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_COORDINATORS_FILL_MASTER, data);

export const GetFillSpecificShiftAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_FILL_SPECIFIC_SHIFT, data);

export const GetFillMasterWeektAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_FILL_MASTER_WEEK, data);
export const GetFillMasterWeekScheduleAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_FILL_MASTER_WEEK_SCHEDULE,
    data
  );
export const GetCaregiverByShiftAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_CAREGIVERS_BY_SHIFT, data);

export const GetEmploymentTypeAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_EMPLOYMENT_TYPE, data);

export const GetPatientsByIdAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_PATIENTS_BY_ID, data);

export const GetPatientsFillMasterByIdAPI = (data) =>
  get(
    API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_PATIENTS_FILL_MASTER_BY_ID,
    data
  );

export const GetSecureMessageAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_SECURE_MESSAGE(data));

export const GetIntrestLinkAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_INTEREST_LINK(data));

export const GetScheduleShiftAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_STAFFING_AGENT.GET_SCHEDULE_SHIFT(data));
