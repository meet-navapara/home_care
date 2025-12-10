const createAsyncCases = (builder, action, key, dataKey = key) => {
  builder
    .addCase(action.pending, (state) => {
      state.loading[key] = true;
      state.error = null;
    })
    .addCase(action.fulfilled, (state, action) => {
      state.loading[key] = false;
      state[dataKey] = action.payload || [];
    })
    .addCase(action.rejected, (state, action) => {
      state.loading[key] = false;
      state.error = action.payload;
    });
};

import {
  GetSMSAudit,
  GetSMSById,
  GetSMSFilterData,
} from "../../../Thunks/ReportsThunks/SMSAuditThunks";

const SMSAuditReducers = (builder) => {
  createAsyncCases(builder, GetSMSAudit, "GetSMSAudit", "smsAudit");
  createAsyncCases(
    builder,
    GetSMSFilterData,
    "GetSMSFilterData",
    "sms_filter_data"
  );
  createAsyncCases(builder, GetSMSById, "GetSMSById", "selectedData");
};

export default SMSAuditReducers;
