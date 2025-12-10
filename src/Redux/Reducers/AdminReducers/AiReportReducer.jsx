import { createSimpleAsyncCases } from "../../Utils/ReduxHelpers";
import {
  DownloadDataById,
  FoldersChatViewById,
  GetChatsFolder,
  GetChatsFolderDropdown,
} from "../../Thunks/Admin/AiReportThunk";

const AiReportReducer = (builder) => {
  createSimpleAsyncCases(
    builder,
    GetChatsFolder,
    "GetChatsFolder",
    "Get_Chats_Folder",
    []
  );

  createSimpleAsyncCases(
    builder,
    FoldersChatViewById,
    "FoldersChatViewById",
    "Folders_Chat_View_By_Id",
    []
  );

  createSimpleAsyncCases(
    builder,
    GetChatsFolderDropdown,
    "GetChatsFolderDropdown",
    "Get_Chats_Folder_Dropdown",
    []
  );

  createSimpleAsyncCases(
    builder,
    DownloadDataById,
    "DownloadDataById",
    "Download_Data_By_Id",
    []
  );
};

export default AiReportReducer;
