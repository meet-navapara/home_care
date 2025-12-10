import { get, post } from "../../ApiBase";
import API_ENDPOINTS from "../../ApiEndPoints";

// Fetch itp smtp config //
export const ITPSmtpConfigAPI = () =>
  get(API_ENDPOINTS.SETUP.ITP_SMTP_CONFIG.BASE);

// update a new itp smtp config
export const EditItpSmtpConfigAPI = (data) =>
  post(API_ENDPOINTS.SETUP.ITP_SMTP_CONFIG.EDIT, data);
