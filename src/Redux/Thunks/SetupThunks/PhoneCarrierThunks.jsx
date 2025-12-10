import { createAsyncThunk } from "@reduxjs/toolkit";

import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import { show } from "../../Slices/AlertSlice";

import {
  AddPhoneCarriersAPI,
  DeletePhoneCarriersAPI,
  EditPhoneCarriersAPI,
  GetPhoneCarriersByIdAPI,
  PhoneCarriersAPI,
} from "../../../Services/Agency/SetupServices/PhoneCarriersServices";

// 🔧 Common App Thunk Creator with ButtonKey support
const createAppThunk = (typePrefix, apiFunc, options = {}) =>
  createAsyncThunk(typePrefix, async (args, { dispatch, rejectWithValue }) => {
    const {
      showSuccess = false,
      successMsg,
      useButtonKey = false,
      extractArgs = (args) => args,
    } = options;

    const { id, formData, params, buttonKey } = extractArgs(args);

    try {
      if (useButtonKey) {
        dispatch(setLoading({ key: buttonKey, value: true }));
      }

      const response =
        formData && id
          ? await apiFunc(id, formData)
          : id
          ? await apiFunc(id)
          : formData
          ? await apiFunc(formData)
          : params
          ? await apiFunc(params)
          : await apiFunc();

      if (showSuccess) {
        dispatch(
          show({
            type: "success",
            message: successMsg || response?.data?.message,
          })
        );
      }

      dispatch(clearError());
      return response.data;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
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

// ✅ Thunks
export const phoneCarriers = createAppThunk(
  "agency/phoneCarriers",
  PhoneCarriersAPI,
  {
    extractArgs: (args) => ({ params: args }),
  }
);

export const getPhoneCarrierById = createAppThunk(
  "phoneCarrier/getById",
  GetPhoneCarriersByIdAPI,
  {
    extractArgs: (id) => ({ id }),
  }
);

export const addPhoneCarriers = createAppThunk(
  "phoneCarriers/add",
  AddPhoneCarriersAPI,
  {
    useButtonKey: true,
    showSuccess: true,
    successMsg: "Phone Carrier added successfully",
    extractArgs: ({ formData, buttonKey }) => ({ formData, buttonKey }),
  }
);

export const deletePhoneCarriers = createAppThunk(
  "phoneCarriers/delete",
  DeletePhoneCarriersAPI,
  {
    useButtonKey: true,
    showSuccess: true,
    successMsg: "Phone carrier deleted successfully",
    extractArgs: ({ id, buttonKey }) => ({ id, buttonKey }),
  }
);

export const editPhoneCarriers = createAppThunk(
  "phoneCarriers/edit",
  EditPhoneCarriersAPI,
  {
    useButtonKey: true,
    showSuccess: true,
    successMsg: "Phone Carrier updated successfully",
    extractArgs: ({ id, formData, buttonKey }) => ({ id, formData, buttonKey }),
  }
);
