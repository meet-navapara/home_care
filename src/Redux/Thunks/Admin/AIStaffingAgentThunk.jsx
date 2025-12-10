import { createAsyncThunk } from "@reduxjs/toolkit";
import { show } from "../../Slices/AlertSlice";
import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import {
  AiStaffingSetupAPI,
  GetPatientListAPI,
  HhaLookupAPI,
  SetUpGetAPI,
  GetCaregiverListAPI,
  GetCardsAPI,
  GetPatientsByCalendarAPI,
  GetCaregiverByCalendarAPI,
  GetCaregiverCallLogsAPI,
  GetCaregiverTextLogsAPI,
  GetLogsAPI,
  GetLogsByIdAPI,
  GetCaregiversByCalendarAPI,
  DeleteLogAPI,
  CaregiverMessagesAPI,
  GetCaregiverLanguagesAPI,
  GetCordinatorsAPI,
  GetFillSpecificShiftAPI,
  GetEmploymentTypeAPI,
  GetPatientsByIdAPI,
  GetCaregiverByShiftAPI,
  GetCordinatorsFillMasterAPI,
  GetPatientsFillMasterByIdAPI,
  GetFillMasterWeektAPI,
  GetSecureMessageAPI,
  GetIntrestLinkAPI,
  GetScheduleShiftAPI,
  CaregiverInterestlinkAPI,
  CaregiverScheduleShiftAPI,
  GetFillMasterWeekScheduleAPI,
  GetInterestedCaregiverListAPI,
  GetPendingPlacementListAPI,
  AssignToCaseAPI,
} from "../../../Services/Admin/AIStaffingAgentServices";

// get

export const GetCaregiverList = createAsyncThunk(
  "ai-staffing-agent/caregiver-list/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCaregiverListAPI(data);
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

// get interested caregivers

export const GetInterestedCaregiverList = createAsyncThunk(
  "ai-staffing-agent/interested-caregiver-list/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetInterestedCaregiverListAPI(data);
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

// get pending placements

export const GetPendingPlacementList = createAsyncThunk(
  "ai-staffing-agent/pending-placement-list/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetPendingPlacementListAPI(data);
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

// get all chats folder to show listing in sidebar of ai report

export const GetPatientList = createAsyncThunk(
  "ai-staffing-agent/patient-list/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetPatientListAPI(data);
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

// save detail of ai staffing setup post

export const AiStaffingSetup = createAsyncThunk(
  "admin/ai-staffing-agent/setup/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await AiStaffingSetupAPI(data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return {
        userMessage: data.UserText,
        aiResponse: response.data,
      };
    } catch (error) {
      console.error("SaveChatFolder thunk error:", error);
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

//get api for hha lookup

export const HhaLookup = createAsyncThunk(
  "admin/hha-lookup/post",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await HhaLookupAPI(data);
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

//get api for setup data show

export const SetUpGet = createAsyncThunk(
  "admin/hha-lookup/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await SetUpGetAPI(data);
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

//get api for dashboard cards

export const DashboardCardsGet = createAsyncThunk(
  "admin/dashboard-cards/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCardsAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Something went wrong!";
        console.log(errorMessage);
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

//get patients by calender api

export const PatientByFilterGet = createAsyncThunk(
  "admin/patients-by-filter/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetPatientsByCalendarAPI(data);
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

//get caregiver by calender api

export const CaregiverByFilterGet = createAsyncThunk(
  "admin/caregiver-by-filter/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCaregiverByCalendarAPI(data);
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

//get caregiver call logs

export const CaregiverCallLogs = createAsyncThunk(
  "admin/caregiver-call-logs/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCaregiverCallLogsAPI(data);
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
//get Logs

export const GetLogs = createAsyncThunk(
  "admin/logs/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetLogsAPI(data);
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

//get caregiver text logs

export const CaregiverTextLogs = createAsyncThunk(
  "admin/caregiver-text-logs/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCaregiverTextLogsAPI(data);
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

// get logs by id

export const GetLogsById = createAsyncThunk(
  "admin/logs/get_by_id",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetLogsByIdAPI(data);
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
// get logs by id

export const GetPlacementById = createAsyncThunk(
  "admin/logs/get_pending_placements",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetPlacementByIdAPI(data);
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

// get caregivers visit by calender

export const CaregiversByCalenderGet = createAsyncThunk(
  "admin/calender-by-calendar/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCaregiversByCalendarAPI(data);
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

// delete log by id

export const deleteLogs = createAsyncThunk(
  "admin/ai-staffing-agent/logs/delete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await DeleteLogAPI(id);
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
          message: errorMessage || "Something went wrong!",
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// send messages to caregiver via call and messages

export const CaregiversMessageSend = createAsyncThunk(
  "admin/ai-staffing-agent/caregiver-messages/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await CaregiverMessagesAPI(data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      console.error("SaveChatFolder thunk error:", error);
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

// send messages to caregiver intrest link

export const CaregiversIntrestLink = createAsyncThunk(
  "admin/ai-staffing-agent/caregiver-intrest-link/post",
  async ({ params, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await CaregiverInterestlinkAPI(params, data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      console.error("SaveChatFolder thunk error:", error);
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

// send messages to caregiver schedule shift

export const CaregiverScheduleShift = createAsyncThunk(
  "admin/ai-staffing-agent/caregiver-schedule-shift/post",
  async ({ params, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await CaregiverScheduleShiftAPI(params, data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      console.error("SaveChatFolder thunk error:", error);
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

// assign to case

export const AssignToCase = createAsyncThunk(
  "admin/ai-staffing-agent/assign-to-case/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      console.log(" AssignToCase payload received =>", data);
      console.log("ButtonKey received =>", buttonKey);
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await AssignToCaseAPI(data);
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

// get caregiver languages

export const GetCaregiverLanguage = createAsyncThunk(
  "ai-staffing-agent/caregiver-language/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCaregiverLanguagesAPI(data);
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

// get Cordinators

export const GetCordinators = createAsyncThunk(
  "ai-staffing-agent/cordinators/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCordinatorsAPI(data);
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

// get Cordinators fill master

export const GetCordinatorsFillMaster = createAsyncThunk(
  "ai-staffing-agent/cordinators-fill-master/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCordinatorsFillMasterAPI(data);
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

// get fill specific shifts

export const GetFillSpecificShifts = createAsyncThunk(
  "ai-staffing-agent/fill-specific-shifts/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetFillSpecificShiftAPI(data);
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

// get fill master week

export const GetFillMasterWeek = createAsyncThunk(
  "ai-staffing-agent/fill-master-week/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetFillMasterWeektAPI(data);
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
export const GetFillMasterWeekSchedule = createAsyncThunk(
  "ai-staffing-agent/fill-master-week-schedule/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetFillMasterWeekScheduleAPI(data);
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

// get caregiver by shift

export const GetCaregiverByShift = createAsyncThunk(
  "ai-staffing-agent/caregiver-by-shift/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetCaregiverByShiftAPI(data);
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

// get employment type

export const GetEmploymentType = createAsyncThunk(
  "ai-staffing-agent/employemnt-type/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetEmploymentTypeAPI(data);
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

// get patients by id

export const GetPatientsById = createAsyncThunk(
  "ai-staffing-agent/patients-by-id/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetPatientsByIdAPI(data);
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

// get patients fill master by id

export const GetPatientsFillMasterById = createAsyncThunk(
  "ai-staffing-agent/patients-fill-master-by-id/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetPatientsFillMasterByIdAPI(data);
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

// get secure message

export const GetSecureMessage = createAsyncThunk(
  "ai-staffing-agent/secure-message/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetSecureMessageAPI(data);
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

// get intrest link

export const GetIntrestLink = createAsyncThunk(
  "ai-staffing-agent/intrest-link/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetIntrestLinkAPI(data);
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

// get schedule shift

export const GetScheduleShift = createAsyncThunk(
  "ai-staffing-agent/schedule-shift/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetScheduleShiftAPI(data);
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
