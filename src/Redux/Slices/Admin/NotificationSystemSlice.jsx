import { createSlice } from "@reduxjs/toolkit";

import NotificationSystemReducers from "../../Reducers/AdminReducers/NotificationSystemReducers";

const initialState = {
  Add_New_Contact: [],
  Get_Contact: [],
  chat_Language: [],
  Chat_View_By_Number: [],
  Chat_View_By_Id: {},
  chat_Template: [],
  Template_Data_Listing: [],
  Sms_Blast_Listing: [],
  Second_Page_Listing: [],
  SmsB_last_Language: [],
  Caregiver_Filter_Language: [],
  Caregiver_Sms_Blast_ViewById: [],
  Blast_Log_View_By_Id: [],
  Employment_Type: [],
  View_Secure_Message_By_Id: [],
  Categories_Listing: [],
  category_Dropdown: [],
  Email_Blast_Listing: [],
  Caregiver_Email_Blast_View_ById: [],
  Blast_Log_Email_View_ById: [],
  Patient_Sms_Blast: [],
  Second_Page_Patient: [],
  Blast_Listing: [],
  SMS_Blast_View: null,
  SMS_Blast_Log: [],
  SMS_Get_Caregivers: [],
  Due_Compliance_Items: [],
  Compliance_Blast_Count: null,
  Timesheet_Blast_Chart: [],
  Recent_Activity_Log: [],
  selectedData: null,
  loading: {},
  error: null,
};

const NotificationSystemSlice = createSlice({
  name: "notification-system",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.selectedData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => NotificationSystemReducers(builder),
});

export const { resetAgencyState } = NotificationSystemSlice.actions;
export default NotificationSystemSlice.reducer;
