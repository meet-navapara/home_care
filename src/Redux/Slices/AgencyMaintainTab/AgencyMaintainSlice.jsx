import { createSlice } from "@reduxjs/toolkit";

import AgencyTabReducer from "../../Reducers/AgencyTabsReducers/AgencyTabReducer";

const initialState = {
  messageDetails: {},
  smtp: {},
  hha: {},
  otherapi: {},
  moduleList: [],
  offices: [],
  permission: [],
  customTabs: [],
  customTabsPermission: [],
  loading: {},
  error: null,
};

const AgencyMaintainSlice = createSlice({
  name: "agencyMaintain",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => AgencyTabReducer(builder),
});

export const { resetAgencyState } = AgencyMaintainSlice.actions;
export default AgencyMaintainSlice.reducer;
