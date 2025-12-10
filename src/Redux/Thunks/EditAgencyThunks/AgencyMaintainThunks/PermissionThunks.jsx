import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  AgencyAssignChildPermissionAddUpdateAPI,
  AgencyAssignPermissionAddUpdateAPI,
  AgencyAssignPermissionAPI,
} from "../../../../Services/Agency/AgencyServices";
import { clearError, setLoading } from "../../../Slices/ApiStatusSlice";
import { show } from "../../../Slices/AlertSlice";

export const agencyAssignPermission = createAsyncThunk(
  "agency/assignPermission",
  async (id, { rejectWithValue }) => {
    try {
      const response = await AgencyAssignPermissionAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching Assigned Permissions";
      return rejectWithValue(errorMsg);
    }
  }
);

// agencySMTPAddUpdate

export const AgencyAssignChildPermissionAddUpdate = createAsyncThunk(
  "agency/assignChildPermissionAddUpdate",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(clearError());
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      const response = await AgencyAssignChildPermissionAddUpdateAPI(
        id,
        formData
      );

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message ||
            "Assigned permissions updated successfully",
        })
      );

      return response.data;
    } catch (error) {
      console.error("Assigned Permissions Update Error:", error);

      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      dispatch(
        show({ type: "error", message: errorMessage || "Something Went Wrong" })
      );
      dispatch(clearError()); // ✅ Show Toast for String Error
      return rejectWithValue(errorMessage);
      // }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // ✅ Stop Button Loader
    }
  }
);

export const agencyAssignPermissionAddUpdate = createAsyncThunk(
  "agency/assignPermissionAddUpdate",
  async ({ id, formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(clearError());
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      const response = await AgencyAssignPermissionAddUpdateAPI(id, formData);

      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message ||
            "Assigned permissions updated successfully",
        })
      );

      return response.data;
    } catch (error) {
      console.error("Assigned Permissions Update Error:", error);

      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      dispatch(
        show({ type: "error", message: errorMessage || "Something Went Wrong" })
      );
      dispatch(clearError()); // ✅ Show Toast for String Error
      return rejectWithValue(errorMessage);
      // }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // ✅ Stop Button Loader
    }
  }
);
