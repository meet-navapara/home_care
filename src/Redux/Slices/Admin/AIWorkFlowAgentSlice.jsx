import { createSlice } from "@reduxjs/toolkit";
import AIWorkFlowAgentReducers from "../../Reducers/AdminReducers/AIWorkFlowAgentReducers";

const initialState = {
  get_compliance_dashboard: null,
  get_dashboard_recent_call_activity: null,
  get_ai_workflow_compliance_call_configuration: null,
  get_call_configuration_by_id: null,
  get_call_logs: null,
  get_messaging_logs: null,
  get_call_logs_history: null,
  get_total_minutes: null,
  get_dashboard_upcoming_deadlines: null,
  get_credits_info: null,
  loading: {},
  error: null,
};

const AIWorkFlowAgentSlice = createSlice({
  name: "aiWorkflowAgent",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.get_call_configuration_by_id = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => AIWorkFlowAgentReducers(builder),
});

export const { resetAgencyState } = AIWorkFlowAgentSlice.actions;
export default AIWorkFlowAgentSlice.reducer;
