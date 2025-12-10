import { get } from "../../ApiBase";
import API_ENDPOINTS from "../../ApiEndPoints";

export const GetSMSAuditAPI = (params) =>
  get(API_ENDPOINTS.REPORTS.SMS_AUDIT.GET, params);
export const GetSMSFilterDataAPI = () =>
  get(API_ENDPOINTS.REPORTS.SMS_AUDIT.FILTER_DATA);
export const GetSMSByIdAPI = (id) =>
  get(API_ENDPOINTS.REPORTS.SMS_AUDIT.GET_BY_ID(id));
