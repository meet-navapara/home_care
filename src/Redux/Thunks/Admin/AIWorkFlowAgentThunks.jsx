import { createAsyncThunk } from "@reduxjs/toolkit";
import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";
import {
  ExportCallLogsAPI,
  ExportMessagingLogsAPI,
  GetAIWorkFlowComplianceCallConfigurationAPI,
  GetCallConfigurationByIdAPI,
  GetCallLogsAPI,
  GetCallLogsHistoryAPI,
  GetComplianceDashboardAPI,
  GetCreditsInfoAPI,
  GetDashboardRecentCallActivityAPI,
  GetDashboardUpcomingDeadlinesAPI,
  GetMessagingLogsAPI,
  GetTotalMinutesAPI,
  PostAlertSettingsAPI,
  PurchaseCreditsAPI,
  UpdateCallConfigurationInfoAPI,
  UpdateCallConfigurationStatusAPI,
} from "../../../Services/Admin/AIWorkFlowAgentServices";

export const GetComplianceDashboard = createAsyncThunk(
  "admin/ai-workflow/dashboard/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetComplianceDashboardAPI(data);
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
export const GetDashboardRecentCallActivity = createAsyncThunk(
  "admin/ai-workflow/dashboard-recent-call-activity/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetDashboardRecentCallActivityAPI(data);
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
export const GetDashboardUpcomingDeadlines = createAsyncThunk(
  "admin/ai-workflow/dashboard-upcoming-deadlines/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetDashboardUpcomingDeadlinesAPI(data);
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
export const GetTotalMinutes = createAsyncThunk(
  "admin/ai-workflow/get-total-minutes",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTotalMinutesAPI(data);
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
// API Get AI WorkFlow Compliance Call-Configuration
export const GetAIWorkFlowComplianceCallConfiguration = createAsyncThunk(
  "admin/ai-workflow/call-configuration/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetAIWorkFlowComplianceCallConfigurationAPI(data);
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

export const GetCallConfigurationById = createAsyncThunk(
  "admin/ai-workflow/call-configuration/get-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCallConfigurationByIdAPI(id);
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
export const UpdateCallConfigurationStatus = createAsyncThunk(
  "admin/ai-workflow/call-configuration/update-status",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await UpdateCallConfigurationStatusAPI(data);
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
export const UpdateCallConfigurationInfo = createAsyncThunk(
  "admin/ai-workflow/call-configuration/update-info",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await UpdateCallConfigurationInfoAPI(data);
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

export const GetCallLogs = createAsyncThunk(
  "admin/ai-workflow/call-logs/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCallLogsAPI(data);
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
export const ExportCallLogs = createAsyncThunk(
  "admin/ai-workflow/call-logs/export",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await ExportCallLogsAPI(data);
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `call-logs-${new Date().toISOString().slice(0, 10)}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Call Logs Exported Successfully",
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

export const GetCallLogsHistory = createAsyncThunk(
  "admin/ai-workflow/call-logs-history/get",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCallLogsHistoryAPI(id);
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
export const GetMessagingLogs = createAsyncThunk(
  "admin/ai-workflow/messaging-logs/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetMessagingLogsAPI(data);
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
export const ExportMessagingLogs = createAsyncThunk(
  "admin/ai-workflow/messaging-logs/export",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await ExportMessagingLogsAPI(data);
      // Download code
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `messaging-logs-${new Date().toISOString().slice(0, 10)}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Call Logs Exported Successfully",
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
// CREDITS

export const GetCreditsInfo = createAsyncThunk(
  "admin/ai-workflow/credit/credit-info",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCreditsInfoAPI();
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
export const PostAlertSettings = createAsyncThunk(
  "admin/ai-workflow/credit/alert-settings",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await PostAlertSettingsAPI(data);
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
export const PurchaseCredits = createAsyncThunk(
  "admin/ai-workflow/credit/purchase-credits",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await PurchaseCreditsAPI(data);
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
