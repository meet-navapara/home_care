// rootReducer.js
import { combineReducers } from "@reduxjs/toolkit";
import authSlice from "../Slices/AuthSlice";

const appReducer = combineReducers({
  auth: authSlice,
});

const rootReducer = (state, action) => {
  if (action.type === "auth/logout") {
    // ✅ Resetting all slices by setting state to undefined
    state = undefined;
    localStorage.clear();
  }

  return appReducer(state, action);
};

export default rootReducer;
