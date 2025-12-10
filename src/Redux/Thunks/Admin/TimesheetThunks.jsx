import { createAsyncThunk } from "@reduxjs/toolkit";

import {
  PostTimeSheetMgmtReasonsAPI,
  AddUpdateCutomizationAPI,
  GetCaregiversIncompleteAPI,
  DeleteTimeSheetMgmtReasonsAPI,
  EditTimeSheetMgmtReasonAPI,
  GetAutoJobsAPI,
  GetCustomizationAPI,
  GetCustomizationOfficesAPI,
  GetDesciplineAPI,
  GetTimeSheetMgmtReasonByIdAPI,
  GetGroupTimesheetAPI,
  GetOrgLogoAPI,
  GetTimesheetAPI,
  PostTimesheetApprovalReqAPI,
  GetTimeSheetByCoordinatorAPI,
  GetTimeSheetCaregiversMostAPI,
  GetTimesheetChatViewAPI,
  GetTimeSheetCoordinatorChartAPI,
  GetTimesheetDashoardAPI,
  GetTimeSheetDisciplineChartAPI,
  GetTimesheetEditReqAPI,
  GetTimesheetFilterAPI,
  GetTimeSheetGroupVisitAPI,
  PostTimeSheetMgmtChatSendAPI,
  DeleteTimeSheetMgmtClearAPI,
  TimeSheetMgmtMarkAsCompleteAPI,
  PostTimeSheetMgmtHHAPushAPI,
  PostTimeSheetMgmtMultiSendSMSAPI,
  PostTimeSheetMgmtSendMailAPI,
  PostTimeSheetMgmtSendPDFMailAPI,
  PostTimeSheetMgmtSendSMSAPI,
  GetTimesheetReasonAPI,
  GetTimeSheetSingleVisitAPI,
  GetTimesheetViewAPI,
  PostTimesheetViewEditReqAPI,
  PostTimesheetViewStoreAPI,
  UpdateAutoJobsAPI,
  GetVisitsPastTimelyFilingAPI,
  PostTimesheetGroupStoreAPI,
  GetSingleTimesheetAPI,
  PostTimesheetSingleEditReqAPI,
  PostTimesheetGroupEditReqAPI,
  GetAuditLogDataAPI,
  GetTimesheetChatViewByIdAPI,
  GetPatientDocumentTypesAPI,
  GetCustomizationAgenciesAPI,
  TimeSheetMgmtExportAPI,
  AddUpdateCutomizationOfficesAPI,
  AddUpdateCutomizationAgenciesAPI,
  TimeSheetMgmtSendViaEmailSMSAPI,
  TimesheetAddNotesAPI,
  TimesheetGetNotesAPI,
  GetNoteTemplatesAPI,
  AddNoteTemplatesAPI,
  UpdateNoteTemplatesAPI,
  GetByIdNoteTemplatesAPI,
  DeleteNoteTemplatesAPI,
  TimesheetRejectReasonAPI,
  TimesheetDeleteNotesAPI,
  GetChatTemplatesAPI,
  GetByIdChatTemplatesAPI,
  AddChatTemplatesAPI,
  UpdateChatTemplatesAPI,
  DeleteChatTemplatesAPI,
  GetRequestEditTemplatesAPI,
  GetByIdRequestEditTemplatesAPI,
  AddRequestEditTemplatesAPI,
  UpdateRequestEditTemplatesAPI,
  DeleteRequestEditTemplatesAPI,
  GetTimeSheetCaregiversMostExcelAPI,
  GetVisitsPastTimelyFilingExcelAPI,
  GetCaregiversIncompleteExcelAPI,
  TimesheetEditReqExcelAPI,
  GetBulkPrintDataAPI,
  GetRejectTimesheetTemplatesAPI,
  GetByIdRejectTimesheetTemplatesAPI,
  AddRejectTimesheetTemplatesAPI,
  UpdateRejectTimesheetTemplatesAPI,
  DeleteRejectTimesheetTemplatesAPI,
} from "../../../Services/Admin/TimeSheetMgmtServices";
import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";

// API TimeSheet Management Dashboard Data
export const TimeSheetMgmtDashboard = createAsyncThunk(
  "admin/timesheet/dashboard",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimesheetDashoardAPI();
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
// API TimeSheet Management Dashboard Coordinator
export const TimeSheetCoordinator = createAsyncThunk(
  "admin/timesheet/dashboard/coordinator",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimeSheetByCoordinatorAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
// API TimeSheet Management Dashboard Coordinator Chart
export const TimeSheetCoordinatorChart = createAsyncThunk(
  "admin/timesheet/dashboard/coordinator/chart",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimeSheetCoordinatorChartAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
// API TimeSheet Management Dashboard Discipline Chart
export const TimeSheetDisciplineChart = createAsyncThunk(
  "admin/timesheet/dashboard/discipline/chart",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimeSheetDisciplineChartAPI();
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
// API TimeSheet Management Dashboard Most Caregivers
export const TimeSheetCaregiversMost = createAsyncThunk(
  "admin/timesheet/dashboard/most-caregiver",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimeSheetCaregiversMostAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);

export const TimeSheetCaregiversMostExcel = createAsyncThunk(
  "admin/timesheet/dashboard/most-caregiver-excel",
  async ({ buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await GetTimeSheetCaregiversMostExcelAPI();
      // Download code
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `caregivers-most-timesheet-submissions-${new Date()
          .toISOString()
          .slice(0, 10)}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message ||
            "Timesheet Excel downloaded successfully",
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

// API TimeSheet Management Dashboard Visits Past Timely Filing
export const VisitsPastTimelyFiling = createAsyncThunk(
  "admin/timesheet/dashboard/visits-past-timely-filing",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetVisitsPastTimelyFilingAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);

export const VisitsPastTimelyFilingExcel = createAsyncThunk(
  "admin/timesheet/dashboard/visits-past-timely-filing-excel",
  async ({ buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await GetVisitsPastTimelyFilingExcelAPI();
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `visits-past-timely-filing-${new Date()
          .toISOString()
          .slice(0, 10)}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message ||
            "Timesheet Excel downloaded successfully",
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
// API TimeSheet Management Dashboard Incomplete Caregivers Data
export const CaregiversIncomplete = createAsyncThunk(
  "admin/timesheet/dashboard/caregivers-incomplete",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCaregiversIncompleteAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);

export const CaregiversIncompleteExcel = createAsyncThunk(
  "admin/timesheet/dashboard/caregivers-incomplete-excel",
  async ({ buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await GetCaregiversIncompleteExcelAPI();
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `caregivers-most-incomplete-timesheets-${new Date()
          .toISOString()
          .slice(0, 10)}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message ||
            "Timesheet Excel downloaded successfully",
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
// API TimeSheet Management Dashboard Incomplete Caregivers Data
export const TimesheetEditReq = createAsyncThunk(
  "admin/timesheet/dashboard/edit-req",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimesheetEditReqAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
export const TimesheetEditReqExcel = createAsyncThunk(
  "admin/timesheet/dashboard/edit-req",
  async ({ buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await TimesheetEditReqExcelAPI();
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `timesheet-edit-requests-${new Date().toISOString().slice(0, 10)}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message ||
            "Timesheet Excel downloaded successfully",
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
// API TimeSheet Digital Management Data
export const TimeSheetMgmt = createAsyncThunk(
  "admin/timesheet",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimesheetAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);

// API Digital TimeSheet Management Filter
export const TimeSheetMgmtFilter = createAsyncThunk(
  "admin/timesheetFilter",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimesheetFilterAPI();
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;
      if (errorMessage) {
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
  }
);
// notification system chat message by id get

export const TimesheetChatViewById = createAsyncThunk(
  "timesheet-system/chat/chat-view-by-id/get",
  async ({ id, id2 }, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimesheetChatViewByIdAPI(id, id2);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
// API Digital TimeSheet Management Filter
export const OrgLogo = createAsyncThunk(
  "admin/org-logo",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetOrgLogoAPI(id);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
export const TimeSheetSingleVisit = createAsyncThunk(
  "admin/timesheet/single-visit",
  async ({ params, headers }, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimeSheetSingleVisitAPI(params, headers);

      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);

export const TimeSheetGroupVisit = createAsyncThunk(
  "admin/timesheet/group-visit",
  async (headers = {}, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimeSheetGroupVisitAPI(headers);

      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
export const GetGroupTimesheet = createAsyncThunk(
  "admin/timesheet/group-timesheet",
  async ({ id, headers = {} }, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetGroupTimesheetAPI(id, headers);

      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
export const GetSingleTimesheet = createAsyncThunk(
  "admin/timesheet/single-timesheet",
  async ({ id, searchParams, headers = {} }, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetSingleTimesheetAPI(id, searchParams, headers);

      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);

// API Digital TimeSheet Management Data View GetByID
export const TimeSheetMgmtDataView = createAsyncThunk(
  "admin/timesheetView",
  async ({ id, searchParams }, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimesheetViewAPI(id, searchParams);

      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.message;

      if (errorMessage) {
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
  }
);
// API Digital TimeSheet Management Get Audit Log
export const GetAuditLogData = createAsyncThunk(
  "admin/auditLog",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetAuditLogDataAPI(id);

      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg); // Store object error in Redux
      } else {
        dispatch(show({ type: "error", message: errorMsg }));
        dispatch(clearError()); // Show error toast
        return rejectWithValue(errorMsg);
      }
    }
  }
);

export const TimeSheetMgmtSendViaEmailSMS = createAsyncThunk(
  "admin/timesheet/sendViaEmailSMS",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await TimeSheetMgmtSendViaEmailSMSAPI(data);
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
// API Digital TimeSheet Management Export
export const TimeSheetMgmtExport = createAsyncThunk(
  "admin/timesheet/export",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await TimeSheetMgmtExportAPI(data);
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `timesheet-${new Date().toISOString().slice(0, 10)}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message ||
            "Timesheet Excel downloaded successfully",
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
// API Digital TimeSheet Management Bulk Print Export
export const GetBulkPrintData = createAsyncThunk(
  "admin/bulkPrint",
  async (updateData, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetBulkPrintDataAPI(updateData);

      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg); // Store object error in Redux
      } else {
        dispatch(show({ type: "error", message: errorMsg }));
        dispatch(clearError()); // Show error toast
        return rejectWithValue(errorMsg);
      }
    }
  }
);
// API Digital TimeSheet Management View Store
export const TimeSheetMgmtViewStore = createAsyncThunk(
  "admin/timesheetViewStore",
  async (
    { formData, id, buttonKey, headers = {} },
    { dispatch, rejectWithValue }
  ) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimesheetViewStoreAPI(id, formData, headers); // API call

      if (localStorage.getItem("authToken")) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message,
          })
        );
      }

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
// API Digital TimeSheet Management View Store
export const TimesheetGroupStore = createAsyncThunk(
  "admin/timesheetViewStore",
  async (
    { formData, id, buttonKey, headers = {} },
    { dispatch, rejectWithValue }
  ) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimesheetGroupStoreAPI(id, formData, headers); // API call

      if (localStorage.getItem("authToken")) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message,
          })
        );
      }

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
// API Digital TimeSheet Management Edit Request
export const TimeSheetMgmtViewEditRequest = createAsyncThunk(
  "admin/timesheetView/edit-request",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimesheetViewEditReqAPI(data); // API call

      if (localStorage.getItem("authToken")) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message,
          })
        );
      }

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
// API Digital TimeSheet Management Edit Request
export const TimeSheetSingleEditRequest = createAsyncThunk(
  "admin/timesheetView/single-edit-request",
  async ({ data, buttonKey, headers = {} }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimesheetSingleEditReqAPI(data, headers); // API call

      if (localStorage.getItem("authToken")) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message,
          })
        );
      }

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
// API Digital TimeSheet Management Edit Request
export const TimeSheetGroupEditRequest = createAsyncThunk(
  "admin/timesheetView/group-edit-request",
  async ({ data, buttonKey, headers = {} }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimesheetGroupEditReqAPI(data, headers); // API call

      if (localStorage.getItem("authToken")) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message,
          })
        );
      }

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
// API Digital TimeSheet Management Edit Request
export const TimesheetApprovalReq = createAsyncThunk(
  "admin/timesheetView/approve-request",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimesheetApprovalReqAPI(data); // API call

      if (localStorage.getItem("authToken")) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message,
          })
        );
      }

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
export const TimesheetAddNotes = createAsyncThunk(
  "admin/timesheetView/add-notes",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await TimesheetAddNotesAPI(data); // API call

      if (localStorage.getItem("authToken")) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message,
          })
        );
      }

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

export const TimesheetDeleteNotes = createAsyncThunk(
  "admin/timesheetView/delete-notes",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await TimesheetDeleteNotesAPI(id); // API call

      if (localStorage.getItem("authToken")) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message,
          })
        );
      }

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

export const TimesheetGetNotes = createAsyncThunk(
  "admin/timesheetView/get-notes",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await TimesheetGetNotesAPI(id);

      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      if (typeof errorMsg === "object") {
        dispatch(setError({ message: errorMsg }));
        return rejectWithValue(errorMsg); // Store object error in Redux
      } else {
        dispatch(
          show({ type: "error", message: errorMsg || "Something Went Wrong" })
        );
        dispatch(clearError()); // Show error toast
        return rejectWithValue(errorMsg);
      }
    }
  }
);

// API Digital TimeSheet Management Send SMS
export const TimeSheetMgmtSendSMS = createAsyncThunk(
  "admin/timesheet/send-sms",
  async ({ formData, id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimeSheetMgmtSendSMSAPI(id, formData); // API call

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
// API Digital TimeSheet Management Send Mail
export const TimeSheetMgmtSendMail = createAsyncThunk(
  "admin/timesheet/send-mail",
  async ({ formData, id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimeSheetMgmtSendMailAPI(id, formData); // API call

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
// API Digital TimeSheet Management Send PDF Mail
export const TimeSheetMgmtSendPDFMail = createAsyncThunk(
  "admin/timesheet/send-pdf-mail",
  async ({ formData, id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimeSheetMgmtSendPDFMailAPI(id, formData); // API call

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

// API Digital TimeSheet Management Send SMS
export const TimeSheetMgmtMultiSendSMS = createAsyncThunk(
  "admin/timesheet/multiSendSMS",
  async ({ formData, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimeSheetMgmtMultiSendSMSAPI(formData); // API call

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
// Timesheet Reason

// Async Thunk for Delete Timesheet Reason
export const TimeSheetMgmtClear = createAsyncThunk(
  "admin/timesheet-reason/clear",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteTimeSheetMgmtClearAPI(id); // API call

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

// Async Thunk for Mark As Completed Timesheet
export const TimeSheetMgmtMarkAsComplete = createAsyncThunk(
  "admin/timesheet-mark/mark-as-complete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await TimeSheetMgmtMarkAsCompleteAPI(id); // API call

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

// API Digital TimeSheet Management Send SMS
export const TimeSheetMgmtHHAPush = createAsyncThunk(
  "admin/timesheetHHAPush",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimeSheetMgmtHHAPushAPI(id); // API call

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

      dispatch(
        show({ type: "error", message: errorMessage || "Something Went Wrong" })
      );
      dispatch(clearError()); // Show error toast
      return rejectWithValue({});
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop button loader
    }
  }
);

// API Digital TimeSheet Management Data View GetByID
export const TimeSheetMgmtChatView = createAsyncThunk(
  "admin/timesheetChatView",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimesheetChatViewAPI(data);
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

// API Digital TimeSheet Management Chat Send
export const TimeSheetMgmtChatSend = createAsyncThunk(
  "admin/timesheet/chat/send",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimeSheetMgmtChatSendAPI(data); // API call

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
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop button loader
    }
  }
);

// API TimeSheet Management Reason
export const TimeSheetMgmtReason = createAsyncThunk(
  "admin/timesheet-reason",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimesheetReasonAPI(data);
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

// Async Thunk for Adding Timesheet Reason
export const addTimeSheetMgmtReasons = createAsyncThunk(
  "admin/timesheet-reason/add",
  async ({ formData, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await PostTimeSheetMgmtReasonsAPI(formData); // API call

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

// Async Thunk for Delete Timesheet Reason
export const deleteTimeSheetMgmtReasons = createAsyncThunk(
  "admin/timesheet-reason/delete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteTimeSheetMgmtReasonsAPI(id); // API call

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

export const getTimeSheetMgmtReasonById = createAsyncThunk(
  "admin/timesheet-reason/getById",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetTimeSheetMgmtReasonByIdAPI(id);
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

// Async Thunk for Editing Timesheet Reason
export const editTimeSheetMgmtReason = createAsyncThunk(
  "phoneCarriers/edit",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      const response = await EditTimeSheetMgmtReasonAPI(id, formData);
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
        dispatch(setError({ key: buttonKey, message: errorMessage })); // ✅ Store Object Error in Redux
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError()); // ✅ Show Toast for String Error
        return rejectWithValue(errorMessage);
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // ✅ Stop Button Loader
    }
  }
);

// Async Thunk Timesheet Customization

// Async Thunk for Adding Timesheet Customization
export const AddUpdateCutomization = createAsyncThunk(
  "admin/customization/add-update",
  async ({ formData, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await AddUpdateCutomizationAPI(formData); // API call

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
// Async Thunk for Adding Timesheet Customization Offices
export const AddUpdateCutomizationOffices = createAsyncThunk(
  "admin/customization/add-update-offices",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await AddUpdateCutomizationOfficesAPI(data); // API call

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
// Async Thunk for Adding Timesheet Customization Agencies
export const AddUpdateCutomizationAgencies = createAsyncThunk(
  "admin/customization/add-update-agencies",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await AddUpdateCutomizationAgenciesAPI(data);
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

export const GetPatientDocumentTypes = createAsyncThunk(
  "admin/customization/get-patient-document-types",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetPatientDocumentTypesAPI(id);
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
export const GetCustomizationOffices = createAsyncThunk(
  "admin/customization-offices/get",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCustomizationOfficesAPI();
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
export const GetCustomizationAgencies = createAsyncThunk(
  "admin/customization-agencies/get",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCustomizationAgenciesAPI();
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
export const GetCustomization = createAsyncThunk(
  "admin/customization/get",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCustomizationAPI();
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
export const GetNoteTemplates = createAsyncThunk(
  "admin/note-templates/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetNoteTemplatesAPI(data);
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
export const GetByIdNoteTemplates = createAsyncThunk(
  "admin/note-templates/get-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetByIdNoteTemplatesAPI(id);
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

export const AddNoteTemplates = createAsyncThunk(
  "admin/note-templates/add",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await AddNoteTemplatesAPI(data);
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
export const UpdateNoteTemplates = createAsyncThunk(
  "admin/note-templates/update",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await UpdateNoteTemplatesAPI(id, data);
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

export const DeleteNoteTemplates = createAsyncThunk(
  "admin/note-templates/delete_by_id",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await DeleteNoteTemplatesAPI(id);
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
export const GetChatTemplates = createAsyncThunk(
  "admin/chat-templates/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetChatTemplatesAPI(data);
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
export const GetByIdChatTemplates = createAsyncThunk(
  "admin/chat-templates/get-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetByIdChatTemplatesAPI(id);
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

export const AddChatTemplates = createAsyncThunk(
  "admin/chat-templates/add",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await AddChatTemplatesAPI(data);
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
export const UpdateChatTemplates = createAsyncThunk(
  "admin/chat-templates/update",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await UpdateChatTemplatesAPI(id, data);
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

export const DeleteChatTemplates = createAsyncThunk(
  "admin/chat-templates/delete_by_id",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await DeleteChatTemplatesAPI(id);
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
export const GetRequestEditTemplates = createAsyncThunk(
  "admin/request-edit-templates/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetRequestEditTemplatesAPI(data);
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
export const GetByIdRequestEditTemplates = createAsyncThunk(
  "admin/request-edit-templates/get-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetByIdRequestEditTemplatesAPI(id);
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

export const AddRequestEditTemplates = createAsyncThunk(
  "admin/request-edit-templates/add",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await AddRequestEditTemplatesAPI(data);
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
export const UpdateRequestEditTemplates = createAsyncThunk(
  "admin/request-edit-templates/update",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await UpdateRequestEditTemplatesAPI(id, data);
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

export const DeleteRequestEditTemplates = createAsyncThunk(
  "admin/request-edit-templates/delete_by_id",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await DeleteRequestEditTemplatesAPI(id);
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
export const TimesheetRejectReason = createAsyncThunk(
  "admin/timesheet/reject-reason",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading
      const response = await TimesheetRejectReasonAPI(id, data);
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

export const GetRejectTimesheetTemplates = createAsyncThunk(
  "admin/reject-timesheet-templates/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetRejectTimesheetTemplatesAPI(data);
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
export const GetByIdRejectTimesheetTemplates = createAsyncThunk(
  "admin/reject-timesheet-templates/get-by-id",
  async (id, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetByIdRejectTimesheetTemplatesAPI(id);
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

export const AddRejectTimesheetTemplates = createAsyncThunk(
  "admin/reject-timesheet-templates/add",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await AddRejectTimesheetTemplatesAPI(data);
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
export const UpdateRejectTimesheetTemplates = createAsyncThunk(
  "admin/reject-timesheet-templates/update",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await UpdateRejectTimesheetTemplatesAPI(id, data);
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

export const DeleteRejectTimesheetTemplates = createAsyncThunk(
  "admin/reject-timesheet-templates/delete_by_id",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await DeleteRejectTimesheetTemplatesAPI(id);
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

// Async Thunk Timesheet Autojobs

export const GetAutoJobs = createAsyncThunk(
  "admin/timesheet-auto_jobs/get",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetAutoJobsAPI();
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
export const GetDescipline = createAsyncThunk(
  "admin/timesheet-descipline/get",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetDesciplineAPI();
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
export const UpdateAutoJobs = createAsyncThunk(
  "admin/timesheet-auto_jobs/update",
  async ({ formData, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await UpdateAutoJobsAPI(formData); // API call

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
