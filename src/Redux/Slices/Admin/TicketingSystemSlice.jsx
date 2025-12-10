import { createSlice } from "@reduxjs/toolkit";

import TicketingSystemReducers from "../../Reducers/AdminReducers/TicketingSystemReducers";

const initialState = {
  awaitingResolution_data: [],
  categoryUser_data: [],
  ticket_overview_chart: [],
  categories: [],
  rootCategories: [],
  ticketsUsers: [],
  ticketsByCategory: [],
  ticketsByUser: [],
  addCategories: [],
  auditTrail: [],
  tickets: [],
  tickets_assign_user: [],
  Send_Mail_Log: [],
  get_mail_config: [],
  incomig_ticket_emails: [],
  merge_tickets: [],
  reminder_data: [],
  all_users_tickets: [],
  All_Attachments: [],
  ticketsMetrics: null,
  selectedData: null,
  assign_users: [],
  loading: {},
  error: null,
};

const TicketingSystemSlice = createSlice({
  name: "ticketing-system",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.selectedData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => TicketingSystemReducers(builder),
});

export const { resetAgencyState } = TicketingSystemSlice.actions;
export default TicketingSystemSlice.reducer;
