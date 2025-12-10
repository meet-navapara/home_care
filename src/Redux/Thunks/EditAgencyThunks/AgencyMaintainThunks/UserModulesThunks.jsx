import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  AgencyModuleListAPI,
  GetCustomTabsAPI,
  GetCustomTabsPermissionAPI,
} from "../../../../Services/Agency/AgencyServices";

export const agencyModuleList = createAsyncThunk(
  "user/modules",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await AgencyModuleListAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching user modules";
      return rejectWithValue(errorMsg);
    }
  }
);
export const getCustomTabs = createAsyncThunk(
  "user/get-custom-tabs",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await GetCustomTabsAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching user modules";
      return rejectWithValue(errorMsg);
    }
  }
);
export const getCustomTabsPermission = createAsyncThunk(
  "user/get-custom-tabs-permission",
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const response = await GetCustomTabsPermissionAPI(data);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching user modules";
      return rejectWithValue(errorMsg);
    }
  }
);
