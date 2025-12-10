import { createSlice } from "@reduxjs/toolkit";
import ITPSMTPConfigReducer from "../../Reducers/AgencyTabsReducers/ITPSMTPConfigReducer";


const initialState = {
  itpSmtpConfig: {},
  loading: {},
  error: null,
};

const ITPSMTPConfigSlice = createSlice({
  name: "ITPSMTPConfig",
  initialState,
  reducers: {
    resetITPSMTPConfig: (state) => {
      state.selectedAgency = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => ITPSMTPConfigReducer(builder),
});

export const { resetITPSMTPConfig } = ITPSMTPConfigSlice.actions;
export default ITPSMTPConfigSlice.reducer;
