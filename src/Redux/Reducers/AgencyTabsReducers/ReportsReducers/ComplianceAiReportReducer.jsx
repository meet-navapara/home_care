import { GetAgencyFilterDropdown, GetComplianceAiReport, GetComplianceAiReportById } from "../../../Thunks/ReportsThunks/ComplianceAiThunk";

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

const ComplianceAiReportReducers = (builder) => {

  createAsyncCases(
    builder,
    GetComplianceAiReport,
    "GetComplianceAiReport",
    "Get_Compliance_AiReport"
  );

  createAsyncCases(
    builder,
    GetComplianceAiReportById,
    "GetComplianceAiReportById",
    "Get_Compliance_AiReportById"
  );

  createAsyncCases(
    builder,
    GetAgencyFilterDropdown,
    "GetAgencyFilterDropdown",
    "Get_Agency_Filter_Dropdown"
  );
};

export default ComplianceAiReportReducers;
