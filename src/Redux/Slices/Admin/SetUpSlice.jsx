import { createSlice } from "@reduxjs/toolkit";

import SetUpReducers from "../../Reducers/AdminReducers/SetUpReducers";

const initialState = {
  setup_form_list: [],
  loading: {},
  error: null,
};

const SetUpSlice = createSlice({
  name: "setup",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.selectedData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => SetUpReducers(builder),
});

export const { resetAgencyState } = SetUpSlice.actions;
export default SetUpSlice.reducer;
