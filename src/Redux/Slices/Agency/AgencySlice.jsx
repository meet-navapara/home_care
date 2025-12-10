import { createSlice } from "@reduxjs/toolkit";

import AgencyReducers from "../../Reducers/AgencyTabsReducers/AgencyReducers";

const initialState = {
  agencies: [],
  selectedAgency: null,
  loading: {},
  error: null,
};

const agencySlice = createSlice({
  name: "agency",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.selectedAgency = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => AgencyReducers(builder),
});

export const { resetAgencyState } = agencySlice.actions;
export default agencySlice.reducer;
