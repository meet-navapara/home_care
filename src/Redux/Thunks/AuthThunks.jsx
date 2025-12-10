import { createAsyncThunk } from "@reduxjs/toolkit";

import { logout } from "../Slices/AuthSlice";
import {
  changePasswordPostAPI,
  DBCheckConfigureAPI,
  ForgetPasswordByEmailAPI,
  ForgetPasswordByIdAPI,
  getActiveSessionsAPI,
  getProfileAPI,
  loginAPI,
  logoutAllSessionsAPI,
  logoutSessionAPI,
  MfaLoginAPI,
  ProfileDisableAPI,
  ProfileVarifyAPI,
  SetNewDetailsAPI,
  SetNewPasswordAPI,
  SetNewProfilePictureAPI,
  SystemMasterAPI,
  SysteModulesAPI,
  TimeSheetGuestLoginAPI,
  UserMFASetupAPI,
  userModulesAPI,
} from "../../Services/AuthServices";
import { clearError, setError, setLoading } from "../Slices/ApiStatusSlice";
import { show } from "../Slices/AlertSlice";

// Login User Thunk
export const login = createAsyncThunk(
  "auth/login",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await loginAPI(data);
      window.scrollTo(0, 0);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      dispatch(
        setError({
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage); // Agar object ho toh Redux me store karo
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// Get Profile Thunk
export const getProfile = createAsyncThunk(
  "auth/getProfile",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await getProfileAPI();
      return response.data;
    } catch (error) {
      
      if (error.response?.data?.message == "Invalid or expired token") {
        // dispatch(logout());
      }

      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch profile!"
      );
    }
  }
);
// Get SystemModules Thunk
export const SystemModules = createAsyncThunk(
  "/auth/system_modules",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await SysteModulesAPI();
      return response.data;
    } catch (error) {
      
      if (error.response?.data?.message == "Invalid or expired token") {
        dispatch(logout());
      }
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch profile!"
      );
    }
  }
);

//  Forget Password

export const ForgetPasswordById = createAsyncThunk(
  "auth/forgetPassword/by/id",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // Button-specific loader start

    try {
      const response = await ForgetPasswordByIdAPI(id); // API Call

      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Password reset email sent",
        })
      );

      return response.data;
    } catch (error) {
      console.error("Forget Password Error:", error);

      const errorMessage =
        error.response?.data?.message || "Error resetting password";

      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );

      return rejectWithValue(errorMessage); // ✅ Redux ke liye error store
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // ✅ Button loader off
    }
  }
);
export const ForgetPasswordByEmail = createAsyncThunk(
  "auth/forgetPassword/by/email",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // Button-specific loader start

    try {
      const response = await ForgetPasswordByEmailAPI(data); // API Call

      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Password reset email sent",
        })
      );

      return response.data;
    } catch (error) {
      console.error("Forget Password Error:", error);

      const errorMessage =
        error.response?.data?.message || "Error resetting password";
      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );

      return rejectWithValue(errorMessage); // ✅ Redux ke liye error store
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // ✅ Button loader off
    }
  }
);

// set new password or update for profile

export const SetNewPassword = createAsyncThunk(
  "auth/reset-password",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true })); // Button-specific loader start

    try {
      const response = await SetNewPasswordAPI(data); // API Call

      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Password reset email sent",
        })
      );

      return response.data;
    } catch (error) {
      console.error("Forget Password Error:", error);

      const errorMessage =
        error.response?.data?.message || "Error resetting password";
      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );

      return rejectWithValue(errorMessage); // ✅ Redux ke liye error store
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // ✅ Button loader off
    }
  }
);

// Get userModules Thunk
export const userModules = createAsyncThunk(
  "/auth/user_modules",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await userModulesAPI();
      return response.data;
    } catch (error) {
      
      if (error.response?.data?.message == "Invalid or expired token") {
        dispatch(logout());
      }
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch profile!"
      );
    }
  }
);
// Get SystemMaster Thunk
export const SystemMaster = createAsyncThunk(
  "/auth/system_master",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await SystemMasterAPI();
      return response.data;
    } catch (error) {
      
      if (error.response?.data?.message == "Invalid or expired token") {
        dispatch(logout());
      }
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch profile!"
      );
    }
  }
);
// Get SystemMaster Thunk
export const DBCheckConfigure = createAsyncThunk(
  "/auth/db_check_configure",
  async (name, { dispatch, rejectWithValue }) => {
    try {
      const response = await DBCheckConfigureAPI(name);
      return response.data;
    } catch (error) {
      
      if (error.response?.data?.message == "Invalid or expired token") {
        dispatch(logout());
      }
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch profile!"
      );
    }
  }
);

// API Digital TimeSheet Management View Store
export const TimeSheetGuestLogin = createAsyncThunk(
  "admin/timesheet/guest/login",
  async ({ data, id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); // Start button-specific loading

      const response = await TimeSheetGuestLoginAPI(id, data); // API call

      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      dispatch(setError({ message: errorMessage }));
      return rejectWithValue(errorMessage); // Store object error in Redux
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false })); // Stop button loader
    }
  }
);

// profile mfa user post api

export const UserMFASetupPost = createAsyncThunk(
  "auth/mfa-user-setup",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true }));
    try {
      const response = await UserMFASetupAPI(data);
      return response?.data;
    } catch (error) {
      console.error("Forget Password Error:", error);
      const errorMessage =
        error.response?.data?.message || "Error resetting password";
      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// profile mfa user post api

export const MFAVarifyPost = createAsyncThunk(
  "auth/mfa-varify",
  async ({ mfa_code, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true }));
    try {
      const response = await ProfileVarifyAPI(mfa_code);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Password reset email sent",
        })
      );
      return response.data;
    } catch (error) {
      console.error("Forget Password Error:", error);
      const errorMessage =
        error?.response?.data?.message || "Error resetting password";
      if (typeof errorMessage === "object") {
        dispatch(
          setError({
            key: buttonKey,
            message: errorMessage,
          })
        );
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage,
          })
        );
      }
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// profile mfa user disable post api

export const UserMFADisablePost = createAsyncThunk(
  "auth/mfa-disable",
  async ({ mfa_code, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true }));
    try {
      const response = await ProfileDisableAPI(mfa_code);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      console.error("Forget Password Error:", error);
      const errorMessage = error.response?.data?.message;
      if (typeof errorMessage === "object") {
        dispatch(
          setError({
            key: buttonKey,
            message: errorMessage,
          })
        );
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage,
          })
        );
      }
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// profile mfa user login post api

export const MFALoginPost = createAsyncThunk(
  "auth/mfa-login",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true }));
    try {
      const response = await MfaLoginAPI(data);
      return response.data;
    } catch (error) {
      console.error("Forget Password Error:", error);
      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

export const changePasswordPost = createAsyncThunk(
  "auth/changePassword",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true }));
    try {
      const response = await changePasswordPostAPI(data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Password changed successfully",
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Error changing password";
      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// Get Active Sessions Thunk
export const getActiveSessions = createAsyncThunk(
  "/user/profile/sessions",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      const response = await getActiveSessionsAPI();
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Error fetching sessions";

      if (typeof errorMessage === "object") {
        return;
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage,
          })
        );
      }
      return rejectWithValue(errorMessage);
    }
  }
);

// Logout Single Session Thunk
export const logoutSession = createAsyncThunk(
  "/profile/sessions/terminate/id",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true }));
    try {
      const response = await logoutSessionAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Session logged out successfully",
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data || "Error logging out session";
      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// Logout All Sessions Thunk
export const logoutAllSessions = createAsyncThunk(
  "auth/logoutAllSessions",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true }));
    try {
      const response = await logoutAllSessionsAPI(id);
      dispatch(
        show({
          type: "success",
          message:
            response?.data?.message || "All sessions logged out successfully",
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Error logging out all sessions";
      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// set new profile or update picture for profile

export const SetNewProfile = createAsyncThunk(
  "auth/set-profile-picture",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(clearError());
    dispatch(setLoading({ key: buttonKey, value: true }));
    try {
      const response = await SetNewProfilePictureAPI(data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Password reset email sent",
        })
      );
      return response.data;
    } catch (error) {
      console.error("Forget Password Error:", error);
      const errorMessage =
        error.response?.data?.message || "Error resetting password";
      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );
      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// set new profile details or update for profile

export const SetNewProfileDetails = createAsyncThunk(
  "auth/reset-profile-details",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    dispatch(setLoading({ key: buttonKey, value: true }));

    try {
      const response = await SetNewDetailsAPI(data);

      dispatch(
        show({
          type: "success",
          message: response?.data?.message || "Password reset email sent",
        })
      );

      return response.data;
    } catch (error) {
      console.error("Forget Password Error:", error);

      const errorMessage =
        error.response?.data?.message || "Error resetting password";
      dispatch(
        setError({
          key: buttonKey,
          message: errorMessage,
        })
      );

      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);
