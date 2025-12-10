import { createAsyncThunk } from "@reduxjs/toolkit";
import { show } from "../../Slices/AlertSlice";
import { clearError, setError, setLoading } from "../../Slices/ApiStatusSlice";
import {
  ChatsFolderAPI,
  ChatsFolderDropdownAPI,
  DeleteChatsAPI,
  DeleteChatsFolderAPI,
  DownloadDataAPI,
  GetChatByIdAPI,
  RenameChatFolderAPI,
  SaveChatFolderAPI,
  SendMessageAPI,
} from "../../../Services/Admin/AiReportServices";
import { id } from "date-fns/locale";

// get all chats folder to show listing in sidebar of ai report

export const GetChatsFolder = createAsyncThunk(
  "ai-report/all-chats-folder/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await ChatsFolderAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// get all forlders dropdown to save chat

export const GetChatsFolderDropdown = createAsyncThunk(
  "ai-report/all-chats-folder/dropdown/get",
  async (data, { dispatch, rejectWithValue }) => {
    try {
      const response = await ChatsFolderDropdownAPI(data);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// send message by id to the folder chats

export const SendMessageByIdChats = createAsyncThunk(
  "admin/ai-report/chats-folder/send-message/post",
  async ({ chatId, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await SendMessageAPI(chatId, data);
      return {
        userMessage: data.UserText,
        aiResponse: response.data,
      };
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// delete chat by id

export const deleteChatFolder = createAsyncThunk(
  "admin/ai-report/chats-folder/delete",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteChatsAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error(error);

      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage || "Something went wrong!",
        })
      );

      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// update chat folder name by id

export const RenameChatFolder = createAsyncThunk(
  "admin/ai-report/chats-folder/update-name/patch",
  async ({ id, data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true }));
      const response = await RenameChatFolderAPI(id, data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";

      if (typeof errorMessage === "object") {
        dispatch(setError({ key: buttonKey, message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// get chat by id in chat folders

export const FoldersChatViewById = createAsyncThunk(
  "admin/ai-report/chat-folders/chat-view-by-id/get",
  async ({ id, page }, { dispatch, rejectWithValue }) => {
    try {
      const response = await GetChatByIdAPI(id, page, "chat-by-id");
      return response.data;
    } catch (error) {
      if (error?.canceled) { 
        return rejectWithValue({ canceled: true });
      }
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);

// seva chat folder for new chat model

export const SaveChatFolder = createAsyncThunk(
  "admin/ai-report/save-chat-folder/post",
  async ({ data, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(clearError());
      dispatch(setLoading({ key: buttonKey, value: true })); 
      const response = await SaveChatFolderAPI(data);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );
      return {
        userMessage: data.UserText,
        aiResponse: response.data,
      };
    } catch (error) {
      console.error("SaveChatFolder thunk error:", error);
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// delete chat folder by id

export const deleteFolder = createAsyncThunk(
  "admin/ai-report/chats-folder/delete-by-id",
  async ({ id, buttonKey }, { dispatch, rejectWithValue }) => {
    try {
      dispatch(setLoading({ key: buttonKey, value: true }));

      const response = await DeleteChatsFolderAPI(id);
      dispatch(
        show({
          type: "success",
          message: response?.data?.message,
        })
      );

      return response.data;
    } catch (error) {
      console.error(error);

      const errorMessage = error.response?.data?.message;
      dispatch(
        show({
          type: "error",
          message: errorMessage || "Something went wrong!",
        })
      );

      return rejectWithValue(errorMessage);
    } finally {
      dispatch(setLoading({ key: buttonKey, value: false }));
    }
  }
);

// download api for data of ai get

export const DownloadDataById = createAsyncThunk(
  "admin/ai-report/chat-folders/download-data-by-id/get",
  async ({ conversationId, chatId }, { dispatch, rejectWithValue }) => {
    try {
      const response = await DownloadDataAPI(conversationId, chatId);
      return response.data;
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Something went wrong!";
      if (typeof errorMessage === "object") {
        dispatch(setError({ message: errorMessage }));
        return rejectWithValue(errorMessage);
      } else {
        dispatch(
          show({
            type: "error",
            message: errorMessage || "Something Went Wrong",
          })
        );
        dispatch(clearError());
        return rejectWithValue({});
      }
    }
  }
);
