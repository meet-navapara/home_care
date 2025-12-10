import { createAsyncThunk } from "@reduxjs/toolkit";
import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";
import {
  AddBlastListingAPI,
  AddBlastListingPatientAPI,
  AddNewContactDropdownAPI,
  AllCategoryDropdownAPI,
  AllEmploymentFilterAPI,
  AllLanguageAddAPI,
  AllLanguageAPI,
  AllLanguageFilterAPI,
  BlastLogEmailViewByIdAPI,
  BlastLogViewByIdAPI,
  BlastViewByIdAPI,
  BlastViewEmailByIdAPI,
  CaregiverEmailBlastListingAPI,
  CaregiverSmsBlastListingAPI,
  ComplianceSMSCopyAPI,
  ComplianceSMSCreateAPI,
  ComplianceSMSCreateNewQueueAPI,
  ComplianceSMSDeleteAPI,
  ComplianceSMSGetCaregiversAPI,
  ComplianceSMSListAPI,
  ComplianceSMSLogAPI,
  ComplianceSMSStartQueueAPI,
  ComplianceSMSStopQueueAPI,
  ComplianceSMSViewAPI,
  TimesheetSMSCopyAPI,
  TimesheetSMSCreateAPI,
  TimesheetSMSCreateNewQueueAPI,
  TimesheetSMSDeleteAPI,
  TimesheetSMSGetCaregiversAPI,
  TimesheetSMSListAPI,
  TimesheetSMSLogAPI,
  TimesheetSMSStartQueueAPI,
  TimesheetSMSStopQueueAPI,
  TimesheetSMSViewAPI,
  ContactAPI,
  CopyBlastEmailPostByIdAPI,
  CopyBlastPostByIdAPI,
  CopyPatientSMSAPI,
  CreatePatientSMSCreateQueueAPIAPI,
  CreatePatientSMSStartQueueAPI,
  CreatePatientSMSStopQueueAPI,
  CreateQueueBlast,
  CreateQueueBlastEmail,
  DeleteBlastAPI,
  DeleteBlastEmailAPI,
  DeleteCategoriesAPI,
  DeletePatientSMSAPI,
  DeleteTemplateAPI,
  EditTemplateAPI,
  GetMessageByIdAPI,
  GetMessageByNumberAPI,
  GetSecureMessageByIdAPI,
  LogPatientSMSAPI,
  MarkAllReadMessageAPI,
  NotificationCategoriesAPI,
  PatientSmsBlastAPI,
  PostBlastAPI,
  PostBlastEmailAPI,
  PostBlastPatientAPI,
  PostCategoriesAPI,
  PostContactAPI,
  PostMessageAPI,
  PostTemplateAPI,
  TemplateAPI,
  TemplateListingAPI,
  UpdateCategories,
  UpdateStartBlast,
  UpdateStartBlastEmail,
  UpdateStopBlast,
  UpdateStopBlastEmail,
  ViewPatientSMSAPI,
  GetQueuesAPI,
  QueuesDeleteAPI,
  DueComplianceItemsAPI,
  QueuesLogAPI,
  NotificationDashboardCardAPI,
  RecipientTypeAPI,
  DueItemsAPI,
  TotalBlastChartAPI,
  ComplianceBlastCountAPI,
  TimesheetBlastChartAPI,
  RecentActivityLogAPI,
  QueuesStopAPI,
  DownloadImgAPI,
} from "../../../Services/Admin/NotificationSystemServices";

// Api : notification system Chat - Add new contact (Caregiver Code/Admission ID - select)
export const AddNewContact = createAsyncThunk(
  "notification-system/caregivers-and-patients/get",
  async (value, { dispatch, rejectWithValue }) => {
    try {
      const response = await AddNewContactDropdownAPI(value);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// get all contact sidebar listing

export const GetContact = createAsyncThunk(
  "notification-system/get-all-contects/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await ContactAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// Api notification system Chat Add new contact post

export const addContact = createAsyncThunk(
  "admin/notification-system/chat/add-contact/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await PostContactAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const DownloadImg = createAsyncThunk(
  "notification-system/chat/secure-attachment/download",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await DownloadImgAPI(data);

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// notification system chat content all language get

export const chatLanguage = createAsyncThunk(
  "notification-system/chat/all-language/get",
  async (value, { dispatch, rejectWithValue }) => {
    try {
      const response = await AllLanguageAPI(value);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// notification system chat message and attachments post

export const sendMessage = createAsyncThunk(
  "admin/notification-system/chat/send-message/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await PostMessageAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system chat message by number get

export const ChatViewByNumber = createAsyncThunk(
  "notification-system/chat/chat-view-by-num/get",
  async (num, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetMessageByNumberAPI(num);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// notification system chat message by id get

export const ChatViewById = createAsyncThunk(
  "notification-system/chat/chat-view-by-id/get",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetMessageByIdAPI(id);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// Admin/Notification chat

export const MarkAllReadMessages = createAsyncThunk(
  "admin/notification/chat/markAllRead",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading(true));

      const response = await MarkAllReadMessageAPI();

      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Marked all messages as read",
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Something went wrong!";

      dispatch(
        show({
          type: "error",
          message: errorMessage || "Something went wrong!",
        })
      );

      dispatch(clearError());
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

// notification system chat content all template get

export const chatTemplate = createAsyncThunk(
  "notification-system/chat/all-template/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TemplateAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something went wrong!",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system template module listing data get

export const TemplateDataListing = createAsyncThunk(
  "notification-system/template/listing-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TemplateListingAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something went wrong!",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system template module listing data edit/update

export const TemplateEdit = createAsyncThunk(
  "admin/notification-system/template/edit-template/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await EditTemplateAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage); // Store object error in Redux
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system template module listing data delete

export const deleteTemplate = createAsyncThunk(
  "admin/notification-system/template/delete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteTemplateAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error(error);

      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage || "Something went wrong!",
        })
      );

      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system template module add data post

export const PostTemplate = createAsyncThunk(
  "admin/notification-system/template/add-template/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await PostTemplateAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver sms blast tab listing get

export const SmsBlastListing = createAsyncThunk( 
  "notification-system/caregiver-sms-blast/listing-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await CaregiverSmsBlastListingAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;

      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver sms blast tab second page add listing get

export const SecondPageListing = createAsyncThunk(
  "notification-system/caregiver-sms-blast/add-blast-listing-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await AddBlastListingAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver-sms-blast all language get

export const SmsBlastLanguage = createAsyncThunk(
  "notification-system/caregiver-sms-blast/all-language/get",
  async (value, { dispatch, rejectWithValue }) => {
    try {
      const response = await AllLanguageAddAPI(value);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver sms blast tab category listing get

export const categoryDropdown = createAsyncThunk(
  "notification-system/caregiver-sms-blast/category-dropdown-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await AllCategoryDropdownAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something went wrong!",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver-sms-blast view by id get

export const CaregiverSmsBlastViewById = createAsyncThunk(
  "admin/notification-system/caregiver-sms-blast/blast-view-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await BlastViewByIdAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver-sms-blast tab add blast post

export const PostBlast = createAsyncThunk(
  "admin/notification-system/caregiver-sms-blast/add-blast/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await PostBlastAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver sms blast tab listing data delete

export const deleteBlastData = createAsyncThunk(
  "admin/notification-system/caregiver-sms-blast/delete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteBlastAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error(error);

      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage || "Something Went Wrong",
        })
      );

      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver-sms-blast all language for filter get

export const CaregiverFilterLanguage = createAsyncThunk(
  "notification-system/caregiver-sms-blast/all-language-for-filter/get",
  async (value, { dispatch, rejectWithValue }) => {
    try {
      const response = await AllLanguageFilterAPI(value);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver-sms-blast-log view by id get

export const BlastLogViewById = createAsyncThunk(
  "admin/notification-system/caregiver-sms-blast/blast-log/get",
  async ({ id, params = {} }, { dispatch, rejectWithValue }) => {
    try {
      const response = await BlastLogViewByIdAPI(id, params);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver-sms-blast all employment type filter get

export const EmploymentType = createAsyncThunk(
  "notification-system/caregiver-sms-blast/employment-type/get",
  async (value, { dispatch, rejectWithValue }) => {
    try {
      const response = await AllEmploymentFilterAPI(value);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver sms blast secure message by id get

export const ViewSecureMessageById = createAsyncThunk(
  "notification-system/caregiver-sms-blast/secure-message/get",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetSecureMessageByIdAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something went wrong!",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// API notification System copy blast post

export const copyBlast = createAsyncThunk(
  "admin/notification-system/caregiver-sms-blast/copy-blast/post",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await CopyBlastPostByIdAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system categories tab listing get

export const CategoriesListing = createAsyncThunk(
  "notification-system/categories/listing-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await NotificationCategoriesAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system categories module listing data edit/update

export const CategoriesEdit = createAsyncThunk(
  "admin/notification-system/categories/edit-categories/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await UpdateCategories(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system categories module add data post

export const PostCategories = createAsyncThunk(
  "admin/notification-system/categories/add-categories/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await PostCategoriesAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system categories tab listing data delete

export const deleteCategoriesData = createAsyncThunk(
  "admin/notification-system/categories/delete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteCategoriesAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error(error);

      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage || "Something Went Wrong",
        })
      );

      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver sms blast tab blast edit/update

export const CreateBlast = createAsyncThunk(
  "admin/notification-system/caregiver-sms-blast/create-blast/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await CreateQueueBlast(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver sms blast tab blast edit/update

export const StartBlast = createAsyncThunk(
  "admin/notification-system/caregiver-sms-blast/start-blast/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await UpdateStartBlast(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver sms blast tab blast edit/update

export const StopBlast = createAsyncThunk(
  "admin/notification-system/caregiver-sms-blast/stop-blast/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await UpdateStopBlast(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver email blast tab listing get

export const EmailBlastListing = createAsyncThunk(
  "notification-system/caregiver-email-blast/listing-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await CaregiverEmailBlastListingAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something went wrong!",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver-email-blast tab add blast post

export const PostBlastEmail = createAsyncThunk(
  "admin/notification-system/caregiver-email-blast/add-blast/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await PostBlastEmailAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver email blast tab listing data delete

export const deleteBlastEmail = createAsyncThunk(
  "admin/notification-system/caregiver-email-blast/delete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteBlastEmailAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error(error);

      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage || "Something Went Wrong",
        })
      );

      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver-email-blast view by id get

export const CaregiverEmailBlastViewById = createAsyncThunk(
  "admin/notification-system/caregiver-email-blast/blast-view-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await BlastViewEmailByIdAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// API notification System copy blast email post

export const copyBlastEmail = createAsyncThunk(
  "admin/notification-system/caregiver-email-blast/copy-blast/post",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await CopyBlastEmailPostByIdAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver-email-blast-log view by id get

export const BlastLogEmailViewById = createAsyncThunk(
  "admin/notification-system/caregiver-email-blast/blast-log/get",
  async ({ id, params = {} }, { dispatch, rejectWithValue }) => {
    try {
      const response = await BlastLogEmailViewByIdAPI(id, params);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system caregiver email blast tab blast edit/update

export const CreateBlastEmail = createAsyncThunk(
  "admin/notification-system/caregiver-email-blast/create-blast/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await CreateQueueBlastEmail(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver email blast tab blast edit/update

export const StartBlastEmail = createAsyncThunk(
  "admin/notification-system/caregiver-email-blast/start-blast/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await UpdateStartBlastEmail(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system caregiver email blast tab blast edit/update

export const StopBlastEmail = createAsyncThunk(
  "admin/notification-system/caregiver-email-blast/stop-blast/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await UpdateStopBlastEmail(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// notification system patients sms blast tab listing get

export const PatientSmsBlast = createAsyncThunk(
  "notification-system/patient-sms-blast/listing-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await PatientSmsBlastAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something went wrong!",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system patient-sms-blast tab add blast post

export const PostBlastPatient = createAsyncThunk(
  "admin/notification-system/patient-sms-blast/add-blast/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await PostBlastPatientAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const CreatePatientSMSCreateQueue = createAsyncThunk(
  "admin/notification-system/patient-sms-blast/create-create-queue",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await CreatePatientSMSCreateQueueAPIAPI(id);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const CreatePatientSMSStartQueue = createAsyncThunk(
  "admin/notification-system/patient-sms-blast/create-start-queue",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await CreatePatientSMSStartQueueAPI(id);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const CreatePatientSMSStopQueue = createAsyncThunk(
  "admin/notification-system/patient-sms-blast/create-stop-queue",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await CreatePatientSMSStopQueueAPI(id);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

export const ViewPatientSMS = createAsyncThunk(
  "notification-system/patient-sms-blast/view-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await ViewPatientSMSAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something went wrong!",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);
export const CopyPatientSMS = createAsyncThunk(
  "admin/notification-system/patient-sms-blast/copy",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await CopyPatientSMSAPI(id);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

export const DeletePatientSMS = createAsyncThunk(
  "notification-system/patient-sms-blast/delete-blast-data",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeletePatientSMSAPI(id);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const LogPatientSMS = createAsyncThunk(
  "notification-system/patient-sms-blast/log-blast-listing-data/get",
  async ({ id, params }, { dispatch, rejectWithValue }) => {
    try {
      const response = await LogPatientSMSAPI(id, params);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system dashboard cards data get

export const DashboardCard = createAsyncThunk(
  "notification-system/dashboard/cards-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await NotificationDashboardCardAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something Went Wrong",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system dashboard total blast dropdown get

export const RecipientType = createAsyncThunk(
  "notification-system/dashboard/total-blast-dropdown/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await RecipientTypeAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something Went Wrong",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system dashboard complaince blast dropdown get

export const ComplianceBlastDropdown = createAsyncThunk(
  "notification-system/dashboard/complaince-blast-dropdown/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await DueItemsAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something Went Wrong",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);
// notification system dashboard total blast chart get

export const TotalBlastChartData = createAsyncThunk(
  "notification-system/dashboard/total-blast-chart/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TotalBlastChartAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something Went Wrong",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);
export const TimesheetBlastChart = createAsyncThunk(
  "/notification-system/blasts/dashboard/timesheet",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TimesheetBlastChartAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something Went Wrong",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);
export const RecentActivityLog = createAsyncThunk(
  "/notification-system/blasts/visit-activity-log",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await RecentActivityLogAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something Went Wrong",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);
export const ComplianceBlastCount = createAsyncThunk(
  "/notification-system/blasts/dashboard/get-compliance-blast-count",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await ComplianceBlastCountAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMsg || "Something Went Wrong",
        })
      );
      return rejectWithValue(errorMsg);
    }
  }
);

// notification system patient sms blast tab second page add listing get
export const SecondPagePatient = createAsyncThunk(
  "notification-system/patient-sms-blast/add-blast-listing-data/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await AddBlastListingPatientAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// Compliance SMS Blast

export const ComplianceSMSList = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/get-blasts",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await ComplianceSMSListAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);
export const ComplianceSMSView = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/view-blast/id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await ComplianceSMSViewAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

export const ComplianceSMSLog = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/get-blast-history/Id",
  async ({ id, params }, { dispatch, rejectWithValue }) => {
    try {
      const response = await ComplianceSMSLogAPI(id, params);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);
export const ComplianceSMSGetCaregivers = createAsyncThunk(
  "/notification-system/blasts/compliance/get-caregivers",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await ComplianceSMSGetCaregiversAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

export const ComplianceSMSCreate = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/create",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await ComplianceSMSCreateAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const ComplianceSMSCreateNewQueue = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/create-new-queue/id",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await ComplianceSMSCreateNewQueueAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const ComplianceSMSStartQueue = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/update-queue/id/start",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await ComplianceSMSStartQueueAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const ComplianceSMSStopQueue = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/update-queue/id/stop",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await ComplianceSMSStopQueueAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const ComplianceSMSCopy = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/copy-blast/id",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await ComplianceSMSCopyAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const ComplianceSMSDelete = createAsyncThunk(
  "/notification-system/blasts/compliance/sms/delete/id",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await ComplianceSMSDeleteAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

export const DueComplianceItems = createAsyncThunk(
  "/notification-system/blasts/compliance/get-due-items",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await DueComplianceItemsAPI();
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;

      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

// Timesheet SMS Blast
export const TimesheetSMSList = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/get-blasts",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TimesheetSMSListAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);
export const TimesheetSMSView = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/view-blast/id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await TimesheetSMSViewAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

export const TimesheetSMSLog = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/get-blast-history/Id",
  async ({ id, params }, { dispatch, rejectWithValue }) => {
    try {
      const response = await TimesheetSMSLogAPI(id, params);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);
export const TimesheetSMSGetCaregivers = createAsyncThunk(
  "/notification-system/blasts/timesheet/get-caregivers",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TimesheetSMSGetCaregiversAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

export const TimesheetSMSCreate = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/create",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await TimesheetSMSCreateAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const TimesheetSMSCreateNewQueue = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/create-new-queue/id",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await TimesheetSMSCreateNewQueueAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const TimesheetSMSStartQueue = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/update-queue/id/start",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await TimesheetSMSStartQueueAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const TimesheetSMSStopQueue = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/update-queue/id/stop",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await TimesheetSMSStopQueueAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

export const TimesheetSMSCopy = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/copy-blast/id",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await TimesheetSMSCopyAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
export const TimesheetSMSDelete = createAsyncThunk(
  "/notification-system/blasts/timesheet/sms/delete/id",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await TimesheetSMSDeleteAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// Setup Queues

export const GetQueues = createAsyncThunk(
  "/notification-system/queue/list",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetQueuesAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

export const QueuesDelete = createAsyncThunk(
  "/notification-system/queue/delete/queue/id",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await QueuesDeleteAPI(id);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

export const QueuesLog = createAsyncThunk(
  "/notification-system/queue/get-blast-history/Id",
  async ({ id, params }, { dispatch, rejectWithValue }) => {
    try {
      const response = await QueuesLogAPI(id, params);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMsg || "Something Went Wrong",
          })
        );
      }
      return rejectWithValue(errorMsg);
    }
  }
);

export const QueuesStop = createAsyncThunk(
  "/notification-system/blasts/queues/update-queue/id/stop",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await QueuesStopAPI(id, data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
