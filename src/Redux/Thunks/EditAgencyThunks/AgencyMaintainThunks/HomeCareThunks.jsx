import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  AgencyHHAAddUpdateAPI,
  AgencyHHAAPI,
  AgencyHHATestAPI,
  TestReplicationAPI,
} from "../../../../Services/Agency/AgencyServices";
import {
  clearError,
  setError,
  setLoading,
} from "../../../Slices/ApiStatusSlice";
import { show } from "../../../Slices/AlertSlice";

export const agencyHHA = createAsyncThunk(
  "agency/hhaGetById",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await AgencyHHAAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching HHA details";
      return rejectWithValue(errorMsg);
    }
  }
);

// agency HHA AddUpdate

export const agencyHHAAddUpdate = createAsyncThunk(
  "agency/hhaAddUpdate",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(clearError());
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      const { data } = await AgencyHHAAddUpdateAPI(id, formData);

      dispatch(
        show({
          type: "success",
          message: data?.message || "HHA details updated successfully",
        })
      );

      return data;
    } catch (error) {
      console.error("HHA Update Error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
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

export const TestHHAAExchange = createAsyncThunk(
  "agency/testReplication",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      dispatch(clearError());
      const response = await AgencyHHATestAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return data;
    } catch (error) {
      console.error("HHA Test Error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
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
export const TestReplication = createAsyncThunk(
  "agency/testReplication",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      dispatch(clearError());
      const response = await TestReplicationAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return data;
    } catch (error) {
      console.error("HHA Update Error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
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
