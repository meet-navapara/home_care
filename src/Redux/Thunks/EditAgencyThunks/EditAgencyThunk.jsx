import {
  AgencyEditAPI,
  AgencyGetByIdAPI,
} from "../../../Services/Agency/AgencyServices";
import { setError, clearError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";

// 🔧 Reusable App Thunk Utility
const createAppThunk = (typePrefix, apiFunc, options = {}) =>
  createAsyncThunk(typePrefix, async (args, { dispatch, rejectWithValue }) => {
    const {
      showSuccess = false,
      successMsg,
      useButtonKey = false,
      extractArgs = (args) => args,
    } = options;

    const { id, formData, buttonKey } = extractArgs(args);

    try {
      if (useButtonKey) {
        dispatch(setLoading({ key: buttonKey, value: true }));
      }

      const response =
        id && formData
          ? await apiFunc(id, formData)
          : id
          ? await apiFunc(id)
          : await apiFunc();

      if (showSuccess && response?.data) {
        dispatch(show({ type: "success", message: response?.data?.message }));
      }

      dispatch(clearError());
      return response.data;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
      } else {
        dispatch(show({ type: "error", message: errorMessage||"Something Went Wrong" }));
        dispatch(clearError());
      }

      return rejectWithValue(
        typeof errorMessage === "string" ? {} : errorMessage
      );
    } finally {
      if (useButtonKey) {
        dispatch(setLoading({ key: buttonKey, value: false }));
      }
    }
  });

// ✅ Get Agency By ID
export const agencyGetById = createAppThunk(
  "agency/getById",
  AgencyGetByIdAPI,
  {
    extractArgs: (id) => ({ id }),
  }
);

// ✅ Edit Agency
export const editAgency = createAppThunk("agency/edit", AgencyEditAPI, {
  useButtonKey: true,
  showSuccess: true,
  successMsg: "Agency updated successfully",
  extractArgs: ({ id, formData, buttonKey }) => ({ id, formData, buttonKey }),
});
