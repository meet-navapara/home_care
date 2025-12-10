import { del, get, post, put } from "../ApiBase";
import API_ENDPOINTS from "../ApiEndPoints";

///// Agency APIs /////
// ReviewNotes:- P2- We need to Review API Variables

// Fetch all agencies
export const GetAgenciesAPI = (params) =>
  get(API_ENDPOINTS.AGENCY.BASE, params);

// Add a new agency
export const AddAgencyAPI = (data) => post(API_ENDPOINTS.AGENCY.BASE, data);

// Fetch agency data with filters
export const GetAgencyDataAPI = (params) =>
  get(API_ENDPOINTS.AGENCY.BASE, params);

// Delete an agency
export const AgencyDeleteAPI = (id) => del(API_ENDPOINTS.AGENCY.DELETE(id));

// Get agency details by ID
export const AgencyGetByIdAPI = (id) => get(API_ENDPOINTS.AGENCY.GET_BY_ID(id));

// Edit agency details
export const AgencyEditAPI = (id, formData) =>
  put(API_ENDPOINTS.AGENCY.EDIT(id), formData);

///// Agency API Maintenance /////

// Fetch list of modules assigned to an agency
export const AgencyModuleListAPI = (id) =>
  get(API_ENDPOINTS.AGENCY.MODULES_LIST(id));
export const GetCustomTabsAPI = (id) =>
  get(API_ENDPOINTS.AGENCY.GET_CUSTOM_TAB(id));
export const GetCustomTabsPermissionAPI = (data) =>
  get(API_ENDPOINTS.AGENCY.GET_CUSTOM_TAB_PERMISSION(data));

///// Tabs /////

// Fetch agency messages
export const AgencyMessageDetailsAPI = (id) =>
  get(API_ENDPOINTS.AGENCY.MESSAGE(id));

// Add or update agency message
export const AgencyMessageAddUpdateAPI = (id, data) =>
  post(API_ENDPOINTS.AGENCY.MESSAGE_ADD_UPDATE(id), data);
// Add or update agency message
export const AgencyProviderTestAPI = (id, data) =>
  post(API_ENDPOINTS.AGENCY.MESSAGE_PROVIDER_TEST(id), data);

// Fetch SMTP settings of an agency
export const AgencySMTPAPI = (id) => get(API_ENDPOINTS.AGENCY.SMTP(id));

// Add or update SMTP settings of an agency
export const AgencySMTPAddUpdateAPI = (id, data) =>
  post(API_ENDPOINTS.AGENCY.SMTP_ADD_UPDATE(id), data);
export const AgencySMTPMailTestAPI = (id, data) =>
  post(API_ENDPOINTS.AGENCY.SMTP_MAIL_TEST(id), data);

// Fetch HHA Exchange details of an agency
export const AgencyHHAAPI = (id) => get(API_ENDPOINTS.AGENCY.HHA(id));

// Fetch HHA offices of an agency
export const AgencyHHAOfficesAPI = (id) =>
  get(API_ENDPOINTS.AGENCY.HHA_OFFICES(id));

// Add or update HHA Exchange details of an agency
export const AgencyHHAAddUpdateAPI = (id, data) =>
  post(API_ENDPOINTS.AGENCY.HHA_ADD_UPDATE(id), data);
export const TestReplicationAPI = (data) =>
  post(API_ENDPOINTS.AGENCY.TEST_REPLICATION, data);

// Test the HHA Exchange API connection
export const AgencyHHATestAPI = (data) =>
  post(API_ENDPOINTS.AGENCY.HHA_TEST_API, data);

// Fetch other APIs linked with an agency
export const AgencyOtherAPI = (id) => get(API_ENDPOINTS.AGENCY.OTHER_API(id));

// Add or update other APIs linked with an agency
export const AgencyOtherAddUpdateAPI = (id, data) =>
  post(API_ENDPOINTS.AGENCY.OTHER_API_ADD_UPDATE(id), data);

// Fetch assigned permissions of an agency
export const AgencyAssignPermissionAPI = (id) =>
  get(API_ENDPOINTS.AGENCY.ASSIGN_PERMISSION(id));

// Add or update assigned permissions of an agency
export const AgencyAssignPermissionAddUpdateAPI = (id, data) =>
  post(API_ENDPOINTS.AGENCY.ASSIGN_PERMISSION_ADD_UPDATE(id), data);
export const AgencyAssignChildPermissionAddUpdateAPI = (id, data) =>
  post(API_ENDPOINTS.AGENCY.ASSIGN_CHILD_PERMISSION(id), data);

///// Agency User APIs /////

// Fetch agency users
export const AgencyUserDataAPI = (OrgId, params) =>
  get(API_ENDPOINTS.USER.BASE(OrgId), params);

// Fetch modules assigned to a user
export const UserPermissionAssign = (id) =>
  get(API_ENDPOINTS.USER.ASSIGN_PERMISSION(id));

// Add a new agency user
export const AddAgencyUserAPI = (AgencyId, data) =>
  post(API_ENDPOINTS.USER.ADD(AgencyId), data);

// Delete an agency user
export const DeleteAgencyUserAPI = (id) => del(API_ENDPOINTS.USER.DELETE(id));

// Get agency user details by ID
export const GetAgencyUserByIdAPI = (id) =>
  get(API_ENDPOINTS.USER.GET_BY_ID(id));

// Edit agency user details
export const EditAgencyUserAPI = (id, data) =>
  put(API_ENDPOINTS.USER.EDIT(id), data);
