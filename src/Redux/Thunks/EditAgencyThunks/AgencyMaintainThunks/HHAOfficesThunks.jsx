import { createAsyncThunk } from "@reduxjs/toolkit";
import { AgencyHHAOfficesAPI } from "../../../../Services/Agency/AgencyServices";

export const agencyHHAOffices = createAsyncThunk(
  "agency/hhaOffices",
  async (id, { rejectWithValue, dispatch }) => {
    try {
      const response = await AgencyHHAOfficesAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg =
        error.response?.data?.message || "Error fetching HHA Offices";
      return rejectWithValue(errorMsg);
    }
  }
);
