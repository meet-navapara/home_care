import { createSlice } from "@reduxjs/toolkit";

import AgencyReducers from "../../Reducers/AgencyTabsReducers/AgencyReducers";

const initialState = {
  agencyUser: [],
  total: 0,
  loading: {},
  error: null,
};

const agencyUserSlice = createSlice({
  name: "agencyUser",
  initialState,
  reducers: {
    resetAgencyUserState: (state) => {
      state.agencyUser = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => AgencyReducers(builder),
});

export const { resetAgencyUserState } = agencyUserSlice.actions;
export default agencyUserSlice.reducer;
