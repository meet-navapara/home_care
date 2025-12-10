import { createSlice } from "@reduxjs/toolkit";

export const profileDataSlice = createSlice({
  name: "profile",
  initialState: "",
  reducers: {
    profileData: (state, action) => {
      state.data = action.payload;
    },
  },
});

export const { profileData } = profileDataSlice.actions;

export default profileDataSlice.reducer;
