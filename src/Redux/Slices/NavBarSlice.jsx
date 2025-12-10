import { createSlice } from "@reduxjs/toolkit";

export const toggleNavSlice = createSlice({
  name: "toggleNav",
  initialState: { showNav: true },
  reducers: {
    toggleNavbar: (state, action, showNav) => {
      state.showNav = !state.showNav;
    },
  },
});

export const { toggleNavbar } = toggleNavSlice.actions;

export default toggleNavSlice.reducer;
