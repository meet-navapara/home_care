import { createSlice } from "@reduxjs/toolkit";
import AiReportReducer from "../../Reducers/AdminReducers/AiReportReducer";

const initialState = {
  Get_Chats_Folder: [],
  Folders_Chat_View_By_Id: [],
  Get_Chats_Folder_Dropdown: [],
  Download_Data_By_Id: [],
  loading: {},
  error: null,
};

const AiReportSlice = createSlice({
  name: "aiReport",
  initialState,
  reducers: {
    resetAgencyState: (state) => {
      state.selectedData = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => AiReportReducer(builder),
});

export const { resetAgencyState } = AiReportSlice.actions;
export default AiReportSlice.reducer;
