import { createAsyncThunk } from "@reduxjs/toolkit";

import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";
import {
  EditItpSmtpConfigAPI,
  ITPSmtpConfigAPI,
} from "../../../Services/Agency/SetupServices/ITPSMTPConfigServices";

// itp smtp config
export const itpSmtpConfig = createAsyncThunk(
  "setup/itpSmtpConfig",
  async (_, { rejectWithValue, dispatch }) => {
    try {
      const response = await ITPSmtpConfigAPI();
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;
      dispatch(show({ type: "error", message: errorMsg }));

      return rejectWithValue(errorMsg);
    }
  }
);

//  add itp smtp config

export const edititpSmtpConfig = createAsyncThunk(
  "setup/edititpSmtpConfig",
  async ({ formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(clearError());
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await EditItpSmtpConfigAPI(formData);

      dispatch(show({ type: "success", message: response?.data?.message }));

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(
          setError({
            message: errorMessage,
          })
        );
        if (errorMessage.AgencyId) {
          dispatch(show({ type: "error", message: errorMessage.AgencyId }));
        }
        return rejectWithValue(errorMessage);
      } else {
        dispatch(show({ type: "error", message: errorMessage||"Something Went Wrong" }));
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
