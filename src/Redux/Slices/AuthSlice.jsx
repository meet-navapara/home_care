import { createSlice } from "@reduxjs/toolkit";
import { AuthExtraReducers } from "../Reducers/AuthExtraReducers"; // Import extraReducers logic

const initialState = {
  user: null,
  profile: null, // ✅ Profile data ke liye state
  loading: {},
  permission: [],
  user_permission: [],
  static_fields: [],
  get_Active_Sessions: [],
  db_check: null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      (state.user = null),
        (state.profile = null), // ✅ Profile data ke liye state
        (state.permission = []),
        (state.user_permission = []),
        (state.static_fields = []),
        (state.get_Active_Sessions = []),
        (state.db_check = null),
        localStorage.removeItem("authToken");
      localStorage.removeItem("caregiverData");
    },
    removePermission: (state) => {
      state.db_check = [];
    },
  },
  extraReducers: (builder) => AuthExtraReducers(builder), // ✅ Alag file ka function use kar rahe hain
});

export const { logout, removePermission } = authSlice.actions;
export default authSlice.reducer;
