import { del, get, patch, post, put } from "./ApiBase";
import API_ENDPOINTS from "./ApiEndPoints";

// ReviewNotes:-P2- Follow proper variable naming conventions for variable name, method name, file name, component name and object keys etc.

/* User Authentication APIs */

// User login
export const loginAPI = (credentials) =>
  post(API_ENDPOINTS.AUTH.LOGIN, credentials);

// Fetch user profile
export const getProfileAPI = () => get(API_ENDPOINTS.AUTH.PROFILE);

export const SysteModulesAPI = () => get(API_ENDPOINTS.AUTH.SYSTEM_MODULES);
export const userModulesAPI = () => get(API_ENDPOINTS.AUTH.USER_MODULES);
export const SystemMasterAPI = () => get(API_ENDPOINTS.AUTH.SYSTEM_MASTER);
export const DBCheckConfigureAPI = (name) =>
  get(API_ENDPOINTS.AUTH.DB_CHECK_CONFIGURE(name));
// Reset Forget password
export const ForgetPasswordByIdAPI = (id) =>
  put(API_ENDPOINTS.AUTH.FORGOT_PASSWORD_ID(id), {});
export const ForgetPasswordByEmailAPI = (data) =>
  put(API_ENDPOINTS.AUTH.FORGOT_PASSWORD_EMAIL, data);
export const SetNewPasswordAPI = (data) =>
  post(API_ENDPOINTS.AUTH.RESET_PASSWORD, data);
export const TimeSheetGuestLoginAPI = (id, data) =>
  post(API_ENDPOINTS.AUTH.TIMESHEET_GUEST_LOGIN(id), data);
export const UserMFASetupAPI = (data) =>
  post(API_ENDPOINTS.AUTH.PROFILE_MFA_USER, data);
export const ProfileVarifyAPI = (data) =>
  post(API_ENDPOINTS.AUTH.PROFILE_MFA_VARIFY, { mfa_code: data });
export const ProfileDisableAPI = (data) =>
  post(API_ENDPOINTS.AUTH.PROFILE_MFA_DISABLE, { mfa_code: data });
export const MfaLoginAPI = (data) => post(API_ENDPOINTS.AUTH.MFA_LOGIN, data);
export const getActiveSessionsAPI = () => get(API_ENDPOINTS.AUTH.SESSIONS);
export const changePasswordPostAPI = (data) =>
  patch(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, data);
export const logoutSessionAPI = (id) =>
  del(API_ENDPOINTS.AUTH.LOGOUT_SESSION(id));
export const logoutAllSessionsAPI = (id) =>
  del(API_ENDPOINTS.AUTH.LOGOUT_ALL_OTHER_SESSION(id));
export const SetNewProfilePictureAPI = ( data) =>
  post(API_ENDPOINTS.AUTH.CHANGE_PROFILE_PICTURE, data);
export const SetNewDetailsAPI = (data) =>
  post(API_ENDPOINTS.AUTH.CHANGE_PROFILE_DETAILS, data);
