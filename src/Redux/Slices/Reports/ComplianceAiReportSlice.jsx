import { createSlice } from "@reduxjs/toolkit";
import ComplianceAiReportReducer from "../../Reducers/AgencyTabsReducers/ReportsReducers/ComplianceAiReportReducer";

const initialState = {
  Get_Compliance_AiReport: [],
  Get_Compliance_AiReportById: [],
  Get_Agency_Filter_Dropdown: [],
  selectedData: null,
  loading: {},
  error: null,
};

const ComplianceAiReportSlice = createSlice({
  name: "compliance-ai-report",
  initialState,
  reducers: {
    resetComplianceAiReport: (state) => {
      state.selectedData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => ComplianceAiReportReducer(builder),
});

export const { resetComplianceAiReport } = ComplianceAiReportSlice.actions;
export default ComplianceAiReportSlice.reducer;
