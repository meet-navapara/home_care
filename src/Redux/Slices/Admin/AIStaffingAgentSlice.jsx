import { createSlice } from "@reduxjs/toolkit";
import AIStaffingAgentReducers from "../../Reducers/AdminReducers/AIStaffingAgentReducers";

const initialState = {
  get_caregiver_list: [],
  get_patient_list: [],
  Folders_Chat_View_By_Id: [],
  Get_Chats_Folder_Dropdown: [],
  Download_Data_By_Id: [],
  Hha_Lookup: [],
  setup_get: [],
  Dashboard_Cards_Get: [],
  Patient_By_Filter_Get: [],
  Caregiver_By_Filter_Get: [],
  Caregiver_Call_Logs: [],
  Caregiver_Text_Logs: [],
  Caregivers_By_Calender_Get: [],
  get_logs: [],
  Get_Caregiver_Language: [],
  Get_Cordinators: [],
  Get_Fill_Specific_Shifts: [],
  Get_Caregiver_By_Shift: [],
  Get_Employment_Type: [],
  Get_Patients_By_Id: [],
  Get_Cordinators_Fill_Master: [],
  Get_Patients_Fill_Master_By_Id: [],
  Get_Fill_Master_Week: [],
  Get_Secure_Message: [],
  Get_Intrest_Link: [],
  Get_Schedule_Shift: [],
  Get_Fill_Master_Week_Schedule: [],
  Get_Interested_Caregiver_List: [],
  Get_Pending_Placement_List: [],
  get_logs_by_id: null,
  get_placement_by_id: null,
  loading: {},
  error: null,
};

const AIStaffingAgentSlice = createSlice({
  name: "aiStaffingAgent",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.selectedData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => AIStaffingAgentReducers(builder),
});

export const { resetAgencyState } = AIStaffingAgentSlice.actions;
export default AIStaffingAgentSlice.reducer;
