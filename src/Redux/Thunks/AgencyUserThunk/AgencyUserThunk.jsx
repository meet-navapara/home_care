import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  AddAgencyUserAPI,
  AgencyUserDataAPI,
  DeleteAgencyUserAPI,
  EditAgencyUserAPI,
  GetAgencyUserByIdAPI,
} from "../../../Services/Agency/AgencyServices";
import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";


// API Thunks
export const agencyUserData = createAsyncThunk(
  "agency/agencyUser",
  async (params, { rejectWithValue,dispatch }) => {
    try {
      const { AgencyId, ...updatedData } = params;
      const response = await AgencyUserDataAPI(AgencyId, updatedData);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;


      return rejectWithValue(errorMsg);
    }
  }
);

// Add Agency User

export const addAgencyUser = createAsyncThunk(
  "agency/addAgencyUser",
  async ({ formData, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(clearError());
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));
      const { AgencyId, ...updatedData } = formData;
      const response = await AddAgencyUserAPI(AgencyId, updatedData);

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
        return rejectWithValue(errorMessage); // ✅ Agar object ho toh Redux me store karo
      } else {
        dispatch(show({ type: "error", message: errorMessage||"Something Went Wrong" }));
        dispatch(clearError()); // ✅ Agar string ho toh toast show karo
        return rejectWithValue({});
      }
 
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// delete Agency User

export const deleteAgencyUser = createAsyncThunk(
  "agency/deleteAgencyUser",
  async ({ agencyId, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteAgencyUserAPI(agencyId); // API call

      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Agency deleted successfully",
        })
      );

      return response.data;
    } catch (error) {
      console.error("Delete Agency Error:", error);

      const errorMessage =
        error.response?.data?.message || "Error deleting agency";
      dispatch(
        setError({
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage); // ✅ Object error Redux state me store hoga
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

export const agencyUserGetById = createAsyncThunk(
  "agency/agencyUserGetById",
  async (id, { rejectWithValue,dispatch }) => {
    try {
      const response = await GetAgencyUserByIdAPI(id);
      return response.data;
    } catch (error) {
      const errorMsg = error.response?.data?.message;


      return rejectWithValue(errorMsg);
    }
  }
);

// Async Thunk for Editing Agency
export const editAgencyUser = createAsyncThunk(
  "agency/edit",
  async ({ id, payload, buttonKey }, { dispatch, rejectWithValue }) => {

    dispatch(clearError());
    dispatch(setLoading({ key: buttonKey, value: true })); // ✅ Start Button Loader

    try {
      const response = await EditAgencyUserAPI(id, payload);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error("Edit Agency Error:", error);

      // ✅ Check if error.response exists before accessing data
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage })); // ✅ Store Object Error in Redux
        if (errorMessage.AgencyId) {
          dispatch(show({ type: "error", message: errorMessage.AgencyId }));
        }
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
