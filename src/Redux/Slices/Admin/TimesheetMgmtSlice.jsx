import { createSlice } from "@reduxjs/toolkit";

import TimesheetMgmtReducers from "../../Reducers/AdminReducers/TimesheetMgmtReducers";

const initialState = {
  timesheet: [],
  dashboard: null,
  coordinators: [],
  mostCaregiver: [],
  pastVisits: [],
  incompleteCaregiver: [],
  disciplineChart: [],
  editReqData: [],
  singleVisit: [],
  groupVisit: [],
  single_timesheet: null,
  group_timesheet: [],
  coordinatorsChart: {},
  customization: null,
  patient_document_types: [],
  getNotes: [],
  note_templates: [],
  get_by_id_note_templates: null,
  chat_templates: [],
  get_by_id_chat_templates: null,
  request_edit_templates: [],
  reject_timehseet_templates: [],
  bulk_print_data: [],
  get_by_id_request_edit_templates: null,
  get_by_id_reject_timehseet_templates: null,
  auto_jobs: [],
  descipline: [],
  chatById: null,
  customization_offices: [],
  customization_agencies: [],
  org_logo: null,
  selectedData: null,
  audit_log_data: [],
  selectedChat: null,
  reasonData: [],
  filterData: [],
  loading: {},
  error: null,
};

const TimesheetMgmtSlice = createSlice({
  name: "timesheet",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.selectedData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => TimesheetMgmtReducers(builder),
});

export const { resetAgencyState } = TimesheetMgmtSlice.actions;
export default TimesheetMgmtSlice.reducer;
