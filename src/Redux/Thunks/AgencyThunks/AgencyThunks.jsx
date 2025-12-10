import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  AddAgencyAPI,
  AgencyDeleteAPI,
  GetAgenciesAPI,
} from "../../../Services/Agency/AgencyServices";
import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";

// 🔧 Reusable App Thunk Utility
const createAppThunk = (typePrefix, apiFunc, options = {}) =>
  createAsyncThunk(typePrefix, async (args, { dispatch, rejectWithValue }) => {
    const {
      showSuccess = false,
      successMsg,
      useButtonKey = false,
      useNavigate = false,
      extractArgs = (args) => args,
    } = options;

    const { id, agencyId, formData, params, buttonKey, navigate } =
      extractArgs(args);

    try {
      if (useButtonKey) {
        dispatch(setLoading({ key: buttonKey, value: true }));
      }

      const response =
        formData && id
          ? await apiFunc(id, formData)
          : agencyId
          ? await apiFunc(agencyId)
          : formData
          ? await apiFunc(formData)
          : params
          ? await apiFunc(params)
          : await apiFunc();

      if (showSuccess) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.message || successMsg,
          })
        );
      }

      if (useNavigate && navigate && response?.data?.Id) {
        navigate(`/agency/edit/${response.data.Id}`);
      }

      dispatch(clearError());
      return response.data;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
      } else {
        dispatch(show({ type: "error", message: errorMessage }));
        dispatch(clearError());
      }

      return rejectWithValue(
        typeof errorMessage === "string" ? {} : errorMessage
      );
    } finally {
      if (useButtonKey) {
        dispatch(setLoading({ key: buttonKey, value: false }));
      }
    }
  });

// ✅ Fetch Agencies
export const fetchAgencies = createAppThunk(
  "agency/fetchAgencies",
  GetAgenciesAPI,
  {
    extractArgs: (args) => ({ params: args }),
  }
);

// ✅ Add Agency with Navigate and Button Loader
export const addAgency = createAppThunk("agency/add", AddAgencyAPI, {
  useButtonKey: true,
  showSuccess: true,
  useNavigate: true,
  extractArgs: ({ formData, buttonKey, navigate }) => ({
    formData,
    buttonKey,
    navigate,
  }),
});

// ✅ Delete Agency with Button Loader
export const deleteAgency = createAppThunk("agency/delete", AgencyDeleteAPI, {
  useButtonKey: true,
  showSuccess: true,
  successMsg: "Agency deleted successfully",
  extractArgs: ({ agencyId, buttonKey }) => ({ agencyId, buttonKey }),
});
