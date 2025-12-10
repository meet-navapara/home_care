import { createSlice } from "@reduxjs/toolkit";

import SMSAuditReducers from "../../Reducers/AgencyTabsReducers/ReportsReducers/SMSAuditReducers";

const initialState = {
  smsAudit: [],
  sms_filter_data: null,
  selectedData: null,
  loading: {},
  error: null,
};

const SMSAuditSlice = createSlice({
  name: "sms-audit",
  initialState,
  reducers: {
    resetSMSAudit: (state) => {
      state.selectedData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => SMSAuditReducers(builder),
});

export const { resetSMSAudit } = SMSAuditSlice.actions;
export default SMSAuditSlice.reducer;
