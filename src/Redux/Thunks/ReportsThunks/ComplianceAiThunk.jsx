import { createAsyncThunk } from "@reduxjs/toolkit";
import { show } from "../../Slices/AlertSlice";
import { clearError } from "../../Slices/ApiStatusSlice";
import {
  GetAgencyFilterDropdownAPI,
  GetComplianceAiReportByIdAPI,
  GetComplianceAPI,
} from "../../../Services/Agency/ReportsServices/ComplianceAIReportServices";
import { resetComplianceAiReport } from "../../Slices/Reports/ComplianceAiReportSlice";

const createAppThunk = (typePrefix, apiFunc, options = {}) =>
  createAsyncThunk(typePrefix, async (args, { dispatch, rejectWithValue }) => {
    const { successMsg, showSuccess = false } = options;
    dispatch(clearError());
    dispatch(resetComplianceAiReport());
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

// for compliance ai report get for listing

export const GetComplianceAiReport = createAppThunk(
  "agency/report/compliance-ai-report/listing/get",
  GetComplianceAPI
);

export const GetComplianceAiReportById = createAppThunk(
  "agency/compliance-ai-report/get-by_Id",
  GetComplianceAiReportByIdAPI
);

export const GetAgencyFilterDropdown = createAppThunk(
  "agency/report/Agency/Filter/dropdown/get",
  GetAgencyFilterDropdownAPI
);