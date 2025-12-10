import { createAsyncThunk } from "@reduxjs/toolkit";

import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";
import {
  AddMergeTicketsAPI,
  AddTicketAPI,
  AddTicketingSetupCategoriesAPI,
  AssignUserDeleteByIdAPI,
  AssignUserPostByIdAPI,
  DashboardARAPI,
  DashboardCUAPI,
  DeleteSetReminderAPI,
  DeleteTicketingSetupCategoriesAPI,
  EditTicketAPI,
  EditTicketingSetupCategoriesAPI,
  GenerateAuthUrlAPI,
  GetAssignedUsersAPI,
  GetAuditTrailAPI,
  GetIncomingTicketEmailsAPI,
  GetMailConfigAPI,
  GetTicketingSystemByIdAPI,
  LogoutOutlookConfigAPI,
  MarkCompleteAPI,
  MergeTicketsAPI,
  MyTicketsAPI,
  RefreshTokenAPI,
  SendCommentAPI,
  SetReminderAPI,
  SetReminderGetByIdAPI,
  SubmitMailConfigAPI,
  TestConnectionAPI,
  TicketAttachmentAPI,
  TicketByCategoriesAPI,
  TicketByUsersAPI,
  TicketingCategoriesDropdownAPI,
  TicketingSetupCategoriesAPI,
  TicketingSystemSendMailLogAPI,
  TicketingSystemTicketsAPI,
  TicketsAddCategoriessAPI,
  TicketsAllUserAPI,
  TicketsAssignUserByIdAPI,
  TicketSendMailAPI,
  TicketsGetByIdAPI,
  TicketsMetricsDataAPI,
  TicketsOverviewChartDataAPI,
  TicketsUserAPI,
  TicketsViewByIdAPI,
  ToggleCronAPI,
  ViewTicketAttachmentAPI,
} from "../../../Services/Admin/TicketingSystemServices";
import { data } from "jquery";

// ticketing system dashboard listing data awaiting resolution

export const Dashboard_AR = createAsyncThunk(
  "admin/ticketing-system/dashboard-ar/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await DashboardARAPI(data);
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
    }
  }
);

// ticketing system dashboard listing data category and user

export const Dashboard_CU = createAsyncThunk(
  "admin/ticketing-system/dashboard-cu/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await DashboardCUAPI(data);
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
    }
  }
);

// API Ticketing System Tickets Overview chart data
export const TicketsOverviewChartData = createAsyncThunk(
  "admin/ticketing-system/tickets-overview-chart-data",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketsOverviewChartDataAPI();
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
    }
  }
);

// API Ticketing System Get By Id
export const TicketsGetById = createAsyncThunk(
  "admin/ticketing-system/tickets-get-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketsGetByIdAPI(id);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || response?.message || "Something went wrong!"; 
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
    }
  }
);
// API Ticketing System Tickets Metrics
export const TicketsMetricsData = createAsyncThunk(
  "admin/ticketing-system/tickets-dashboard/metrics",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketsMetricsDataAPI(data);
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
    }
  }
);

// API Ticketing System Tickets User
export const SendComment = createAsyncThunk(
  "admin/ticketing-system/tickets/send-comments",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await SendCommentAPI(id, data); // API call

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
        dispatch(clearError()); // Show error toast
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop button loader
    }
  }
);
// API Ticketing System Add Tickets User
export const TicketAdd = createAsyncThunk(
  "admin/ticketing-system/tickets/add",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await AddTicketAPI(data); // API call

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
        dispatch(clearError()); // Show error toast
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop button loader
    }
  }
);
// API Ticketing System Edit Tickets User
export const TicketEdit = createAsyncThunk(
  "admin/ticketing-system/tickets/edit",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await EditTicketAPI(id, data); // API call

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
        dispatch(clearError()); // Show error toast
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop button loader
    }
  }
);
// API Ticketing System Tickets View
export const TicketsViewById = createAsyncThunk(
  "admin/ticketing-system/tickets-view-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketsViewByIdAPI(id);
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
    }
  }
);
// API Ticketing System Add Tickets Categories
export const TicketsAddCategories = createAsyncThunk(
  "admin/ticketing-system/tickets-add-categories/get",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketsAddCategoriessAPI(params);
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
    }
  }
);

// API Ticketing System Tickets send mail post

export const sendMailTickets = createAsyncThunk(
  "admin/ticketing-system/tickets/send-mail/post",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await TicketSendMailAPI(id, data);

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

// API Ticketing System Audit Trail
export const GetAuditTrail = createAsyncThunk(
  "admin/ticketing-system/audit-trail/get",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetAuditTrailAPI(id);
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
    }
  }
);
// API Ticketing System Tickets User
export const TicketsUser = createAsyncThunk(
  "admin/ticketing-system/tickets-users/get",
  async (params, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketsUserAPI(params);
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
    }
  }
);
// API Ticketing System Setup Categories
export const TicketingSetupCategories = createAsyncThunk(
  "admin/ticketing-system/setup-categories/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketingSetupCategoriesAPI(data);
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
    }
  }
);

// API Ticketing System Tickets User
export const GetAssignedUsers = createAsyncThunk(
  "admin/ticketing-system/tickets-assigned-users/get",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetAssignedUsersAPI();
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
    }
  }
);

// api ticketing system root category dropdown

export const TicketingRootCategories = createAsyncThunk(
  "admin/ticketing-system/root-categories/get",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketingCategoriesDropdownAPI();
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
    }
  }
);

// Async Thunk for Adding Ticket Categories
export const addTicketingCategories = createAsyncThunk(
  "admin/ticketing-system/setup-categories/add",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await AddTicketingSetupCategoriesAPI(data); // API call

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
        return rejectWithValue(errorMessage); // Store object error in Redux
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError()); // Show error toast
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop button loader
    }
  }
);

// Async Thunk for Delete categories

export const deleteTicketingSystem = createAsyncThunk(
  "admin/timesheet-/delete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteTicketingSetupCategoriesAPI(id);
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
          message: errorMessage,
        })
      );

      return rejectWithValue(errorMessage); // Store error in Redux state
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

export const getTicketingSystemById = createAsyncThunk(
  "admin/ticketing-system/getById",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTicketingSystemByIdAPI(id);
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
    }
  }
);

// Async Thunk for Editing Timesheet
export const editTicketingSystem = createAsyncThunk(
  "phoneCarriers/edit",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // Start Button Loader

    try {
      const response = await EditTicketingSetupCategoriesAPI(id, formData);
      dispatch(clearError());
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error(error);

      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage })); // Store Object Error in Redux
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError()); // Show Toast for String Error
        return rejectWithValue(errorMessage);
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop Button Loader
    }
  }
);

// ticketing system tickets data get

export const TicketingSystemTickets = createAsyncThunk(
  "admin/ticketing-system/tickets/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketingSystemTicketsAPI(data);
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
    }
  }
);
export const TicketingSystemMyTickets = createAsyncThunk(
  "admin/ticketing-system/tickets/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await MyTicketsAPI(data);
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
    }
  }
);

// API Ticketing System Reports Tickets By Categories
export const TicketByCategories = createAsyncThunk(
  "admin/ticketing-system/reports-by-categories/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketByCategoriesAPI(data);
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
    }
  }
);

// API Ticketing System Reports Tickets By users
export const TicketByUsers = createAsyncThunk(
  "admin/ticketing-system/reports-by-users/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketByUsersAPI(data);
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
    }
  }
);

// API Ticketing System Tickets merge tickets get

export const GetMergeMainTicket = createAsyncThunk(
  "admin/ticketing-system/tickets/merge-tickets/get",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await MergeTicketsAPI();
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
    }
  }
);

// API Ticketing System Tickets merge tickets post

export const AddMergeTickets = createAsyncThunk(
  "admin/ticketing-system/tickets/merge-tickets/add",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await AddMergeTicketsAPI(data);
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

// API Ticketing System set reminder tickets post

export const setReminderTickets = createAsyncThunk(
  "admin/ticketing-system/tickets/set-reminder/send",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await SetReminderAPI(data);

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

// API Ticketing System Tickets mark complete post

export const markCompleteTickets = createAsyncThunk(
  "admin/ticketing-system/tickets/mark-complete/send",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await MarkCompleteAPI(data);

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

// set reminder listing data popup get by id

export const SetReminderGetById = createAsyncThunk(
  "admin/ticketing-system/set-reminder-get-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await SetReminderGetByIdAPI(id);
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
    }
  }
);

// set reminder listing data delete

export const deleteSetReminder = createAsyncThunk(
  "ticketing system/ticket/set-reminder/delete",
  async ({ Id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteSetReminderAPI(Id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// API Ticketing System Tickets all users get

export const AllUsersTickets = createAsyncThunk(
  "admin/ticketing-system/all-ticket-user/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketsAllUserAPI(data);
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
    }
  }
);

// API Ticketing System Tickets Assign User by id

export const TicketsAssignUserId = createAsyncThunk(
  "admin/ticketing-system/tickets-assign-users-by-id/get",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketsAssignUserByIdAPI(id);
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
    }
  }
);

// API Ticketing System Tickets all attachment by id get

export const AllAttachmentsById = createAsyncThunk(
  "admin/ticketing-system/all-attachments-by-id/get",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketAttachmentAPI(id);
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
    }
  }
);
// API Ticketing System Tickets View attachment by id get

export const ViewTicketAttachments = createAsyncThunk(
  "admin/ticketing-system/view-attachments-by-id/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await ViewTicketAttachmentAPI(data);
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
    }
  }
);

// API Ticketing System assign to user tickets post

export const assignToUserTickets = createAsyncThunk(
  "admin/ticketing-system/tickets/assign-user/post",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await AssignUserPostByIdAPI(id, data);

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

// API Ticketing System send mail log get

export const SendMailLog = createAsyncThunk(
  "admin/ticketing-system/send-mail-log/get",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await TicketingSystemSendMailLogAPI(id);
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
    }
  }
);

// API Ticketing System assign user delete api

export const deleteAssignUser = createAsyncThunk(
  "ticketing system/ticket/assign-user/delete",
  async (
    { ticketId, assignUserId, buttonKey },
    { dispatch, rejectWithValue }
  ) => {
    const payload = {
      ticketId,
      assignUserId,
    };
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await AssignUserDeleteByIdAPI(payload);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// Async Thunk for Submit Ticket Mail Config
export const SubmitMailConfig = createAsyncThunk(
  "admin/ticketing-system/mail-config/data/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await SubmitMailConfigAPI(data); // API call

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
        return rejectWithValue(errorMessage); // Store object error in Redux
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError()); // Show error toast
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop button loader
    }
  }
);
// Async Thunk for Get Ticket Mail Config
export const GetMailConfig = createAsyncThunk(
  "admin/ticketing-system/get-mail-config",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetMailConfigAPI(); // API call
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
    }
  }
);

// Async Thunk for Get Incoming Ticket Emails
export const GetIncomingTicketEmails = createAsyncThunk(
  "admin/ticketing-system/incoming-ticket-emails",
  async (page, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetIncomingTicketEmailsAPI(page);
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
    }
  }
);

// ticketing system refresh token get for incoming mail congfig

export const RefreshTokenData = createAsyncThunk(
  "admin/ticketing-system/tickets/mail-config/send",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      const response = await RefreshTokenAPI(data);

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

// API Ticketing System Tickets incoming mail config patch

export const GenerateAuthUrl = createAsyncThunk(
  "admin/ticketing-system/tickets/generate-auth-url",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await GenerateAuthUrlAPI(data);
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

export const ToggleOutlookCron = createAsyncThunk(
  "admin/ticketing-system/tickets/toggle-cron/patch",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await ToggleCronAPI(data);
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

// ticketing system Logout Outlook Config for incoming mail congfig

export const LogoutOutlookConfig = createAsyncThunk(
  "admin/ticketing-system/tickets/logout-outlook-config/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await LogoutOutlookConfigAPI(data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// ticketing system test connection for mail config post

export const TestConnection = createAsyncThunk(
  "admin/ticketing-system/tickets/test-connection/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await TestConnectionAPI(data);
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
