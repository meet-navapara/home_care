import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  AgencySMTPAddUpdateAPI,
  AgencySMTPAPI,
  AgencySMTPMailTestAPI,
} from "../../../../Services/Agency/AgencyServices";
import {
  clearError,
  setError,
  setLoading,
} from "../../../Slices/ApiStatusSlice";
import { show } from "../../../Slices/AlertSlice";

export const agencySMTP = createAsyncThunk(
  "agency/smtp",
  async (id, { rejectWithValue,dispatch }) => {
    try {
      const response = await AgencySMTPAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching SMTP details";
      return rejectWithValue(errorMsg);
    }
  }
);

// agencySMTPAddUpdate

export const agencySMTPAddUpdate = createAsyncThunk(
  "agency/smtpAddUpdate",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(clearError());
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      const response = await AgencySMTPAddUpdateAPI(id, formData);
      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message || "SMTP details updated successfully",
        })
      );

      return response.data;
    } catch (error) {
      console.error("SMTP Update Error:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage })); // ✅ Store Object Error in Redux
        return rejectWithValue(errorMessage);
      } else {
        dispatch(show({ type: "error", message: errorMessage||"Something Went Wrong" }));
        dispatch(clearError()); // ✅ Show Toast for String Error

        return rejectWithValue(errorMessage);
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // ✅ Stop Button Loader
    }
  }
);

// agency Message Details Agency Provider Test API

export const agencySMTPMailTest = createAsyncThunk(
  "agency/smtpTest/API",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    dispatch(clearError());
    try {
      const response = await AgencySMTPMailTestAPI(id, formData);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error("Message Update Error:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage })); // ✅ Store Object Error in Redux
        return rejectWithValue(errorMessage);
      } else {
        dispatch(show({ type: "error", message: errorMessage||"Something Went Wrong" }));
        dispatch(clearError()); // ✅ Show Toast for String Error
        return rejectWithValue(errorMessage);
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // ✅ Stop Button Loader
    }
  }
);
