import { createSlice } from "@reduxjs/toolkit";

import PhoneCarrierReducers from "../../Reducers/AgencyTabsReducers/PhoneCarrierReducers";

const initialState = {
  phoneCarrier: [],
  selectedPhoneCarrier: null,
  loading: {},
  error: null,
};

const PhoneCarriersSlice = createSlice({
  name: "phoneCarriers",
  initialState,
  reducers: {
    resetPhoneCarrier: (state) => {
      state.selectedAgency = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => PhoneCarrierReducers(builder),
});

export const { resetPhoneCarrier } = PhoneCarriersSlice.actions;
export default PhoneCarriersSlice.reducer;
