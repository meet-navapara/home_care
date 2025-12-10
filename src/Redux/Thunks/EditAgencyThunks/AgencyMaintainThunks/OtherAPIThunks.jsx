import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  AgencyOtherAPI,
  AgencyOtherAddUpdateAPI,
} from "../../../../Services/Agency/AgencyServices";
import {
  clearError,
  setError,
  setLoading,
} from "../../../Slices/ApiStatusSlice";
import { show } from "../../../Slices/AlertSlice";

export const agencyOther = createAsyncThunk(
  "agency/otherapi",
  async (id, { rejectWithValue,dispatch }) => {
    try {
      const response = await AgencyOtherAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching Other API details";
      return rejectWithValue(errorMsg);
    }
  }
);

// agencySMTPAddUpdate

export const agencyOtherAddUpdate = createAsyncThunk(
  "agency/otherAddUpdate",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {

    dispatch(clearError());
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      const response = await AgencyOtherAddUpdateAPI(id, formData);

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message || "Other API details updated successfully",
        })
      );

      return response.data;
    } catch (error) {
      console.error("Other API Update Error:", error);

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
