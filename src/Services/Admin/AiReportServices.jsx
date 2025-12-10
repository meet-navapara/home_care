import { del, get, patch, post } from "../ApiBase";
import API_ENDPOINTS from "../ApiEndPoints";

export const ChatsFolderAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_REPORT.CHATS_FOLDER, data);

export const ChatsFolderDropdownAPI = (data) =>
  get(API_ENDPOINTS.ADMIN.AI_REPORT.CHATS_FOLDER_DROPDOWN, data);

export const SendMessageAPI = (id, data) =>
  post(API_ENDPOINTS.ADMIN.AI_REPORT.SEND_MESSAGE(id), data);

export const SaveChatFolderAPI = (data) =>
  post(API_ENDPOINTS.ADMIN.AI_REPORT.SAVE_CHAT_FOLDER, data);

export const DeleteChatsAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.AI_REPORT.DELETE_CHAT(id));

export const DeleteChatsFolderAPI = (id) =>
  del(API_ENDPOINTS.ADMIN.AI_REPORT.DELETE_CHAT_FOLDER(id));

export const RenameChatFolderAPI = (id, data) =>
  patch(API_ENDPOINTS.ADMIN.AI_REPORT.RENAME_CHAT(id), data);

export const GetChatByIdAPI = (id, page, cancelKey = "chat-by-id") =>
  get(`${API_ENDPOINTS.ADMIN.AI_REPORT.GET_CHAT_BY_ID(id)}?page=${page}`, {}, {}, cancelKey);

export const DownloadDataAPI = (id, chatId) =>
  get(API_ENDPOINTS.ADMIN.AI_REPORT.DOWNLOAD_DATA(id, chatId));
