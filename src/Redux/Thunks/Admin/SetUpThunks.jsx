import { createAsyncThunk } from "@reduxjs/toolkit";

import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";
import {
  SetUpAddFormBuilderAPI,
  SetUpFormListAPI,
} from "../../../Services/Admin/SetUpServices";

// API SetUp Add Form Builder
export const SetUpAddFormBuilder = createAsyncThunk(
  "admin/setup/form-builder/add",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await SetUpAddFormBuilderAPI(data); // API call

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
// API SetUp  Form List
export const SetUpFormList = createAsyncThunk(
  "admin/setup/form-builder/add",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await SetUpFormListAPI(); // API call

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
