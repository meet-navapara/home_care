import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  AgencyMessageAddUpdateAPI,
  AgencyMessageDetailsAPI,
  AgencyProviderTestAPI,
  AgencySMTPAddUpdateAPI,
} from "../../../../Services/Agency/AgencyServices";
import {
  clearError,
  setError,
  setLoading,
} from "../../../Slices/ApiStatusSlice";
import { show } from "../../../Slices/AlertSlice";

export const agencyMessageDetails = createAsyncThunk(
  "agency/messageDetails",
  async (id, { rejectWithValue,dispatch }) => {
    try {
      const response = await AgencyMessageDetailsAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching Message Details";
      return rejectWithValue(errorMsg);
    }
  }
);

// agency Message Details Add & Update

export const agencyMessageAddUpdate = createAsyncThunk(
  "agency/messageAddUpdate",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    dispatch(clearError());
    try {
      const response = await AgencyMessageAddUpdateAPI(id, formData);

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message || "Message details updated successfully",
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
// agency Message Details Agency Provider Test API

export const agencyProviderTest = createAsyncThunk(
  "agency/providerTest/API",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    dispatch(clearError());
    try {
      const response = await AgencyProviderTestAPI(id, formData);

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

