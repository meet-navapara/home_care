import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  GetSMSAuditAPI,
  GetSMSByIdAPI,
  GetSMSFilterDataAPI,
} from "../../../Services/Agency/ReportsServices/SMSAuditServices";
import { show } from "../../Slices/AlertSlice";
import { resetSMSAudit } from "../../Slices/Reports/SMSAuditSlice";
import { clearError } from "../../Slices/ApiStatusSlice";

// 🔧 Common App Thunk Creator
const createAppThunk = (typePrefix, apiFunc, options = {}) =>
  createAsyncThunk(typePrefix, async (args, { dispatch, rejectWithValue }) => {
    const { successMsg, showSuccess = false } = options;

    dispatch(clearError());
    dispatch(resetSMSAudit());

    try {
      const response = await apiFunc(args);

      if (showSuccess && successMsg) {
        dispatch(
          show({
            type: "success",
            message: successMsg || response?.data?.message,
          })
        );
      }

      return response.data;
    } catch (error) {
      const errMsg = error.response?.data?.message || "Something went wrong!";
      dispatch(show({ type: "error", message: errMsg }));
      return rejectWithValue(errMsg);
    }
  });

// ✅ Thunks
export const GetSMSAudit = createAppThunk(
  "agency/sms-audit/get",
  GetSMSAuditAPI
);

export const GetSMSFilterData = createAppThunk(
  "agency/sms-audit/filter-data",
  GetSMSFilterDataAPI
);
export const GetSMSById = createAppThunk(
  "agency/sms-audit/by_Id",
  GetSMSByIdAPI
);
