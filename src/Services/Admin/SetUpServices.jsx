import { get, post } from "../ApiBase";
import API_ENDPOINTS from "../ApiEndPoints";

// ReviewNotes:-P1- API method name should include action name

// SetUp Add Form Builder
export const SetUpAddFormBuilderAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.SETUP.ADD_FORM_BUILDER, data);
// SetUp Form Listing
export const SetUpFormListAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.SETUP.FORM_LIST, data);
