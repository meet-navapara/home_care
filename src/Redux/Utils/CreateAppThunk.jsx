// utils/createAppThunk.js
import { setLoading, clearError, setError } from "../Slices/ApiStatusSlice";
import { show } from "../Slices/AlertSlice";
import { logout } from "../Slices/AuthSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const CreateAppThunk = (
  type,
  apiFunc,
  {
    showSuccess = false,
    successMessageKey = "message",
    useButtonLoader = false,
    handleAuthFailure = false,
  } = {}
) => {
  return createAsyncThunk(type, async (args, { dispatch, rejectWithValue }) => {
    const buttonKey = args?.buttonKey;

    if (useButtonLoader && buttonKey) {
      dispatch(setLoading({ key: buttonKey, value: true }));
    }

    try {
      if (!useButtonLoader) dispatch(clearError());

      const response = await apiFunc(args?.data || args?.id || args);

      // Success toast
      if (showSuccess) {
        dispatch(
          show({
            type: "success",
            message: response?.data?.[successMessageKey] || "Success!",
          })
        );
      }

      return response.data;
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message || "Something went wrong!";

      if (handleAuthFailure && errorMessage === "Invalid or expired token") {
        dispatch(logout());
      }

      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );

      return rejectWithValue(errorMessage);
    } finally {
      if (useButtonLoader && buttonKey) {
        dispatch(setLoading({ key: buttonKey, value: false }));
      }
    }
  });
};
