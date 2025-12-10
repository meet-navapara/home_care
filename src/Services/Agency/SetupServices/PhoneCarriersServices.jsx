import { get, post, put, del } from "../../ApiBase";
import API_ENDPOINTS from "../../ApiEndPoints";

//// Phone Carriers APIs /////

// Fetch phone carriers list
export const PhoneCarriersAPI = (params) =>
  get(API_ENDPOINTS.SETUP.PHONE_CARRIERS.BASE, params);

// Get phone carrier details by ID
export const GetPhoneCarriersByIdAPI = (id) =>
  get(API_ENDPOINTS.SETUP.PHONE_CARRIERS.GET_BY_ID(id));

// Add a new phone carrier
export const AddPhoneCarriersAPI = (data) =>
  post(API_ENDPOINTS.SETUP.PHONE_CARRIERS.BASE, data);

// Delete a phone carrier
export const DeletePhoneCarriersAPI = (id) =>
  del(API_ENDPOINTS.SETUP.PHONE_CARRIERS.DELETE(id));

// Edit phone carrier details
export const EditPhoneCarriersAPI = (id, data) =>
  put(API_ENDPOINTS.SETUP.PHONE_CARRIERS.EDIT(id), data);
