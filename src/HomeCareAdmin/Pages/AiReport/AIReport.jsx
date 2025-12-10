import { useEffect, useRef, useState } from "react";
import AIReportInputBox from "./AIReportInputBox";
import AIReportSidebar from "./AIReportSidebar";
import AIReportModel from "./AIReportModel";
import { useDispatch, useSelector } from "react-redux";
import {
  FoldersChatViewById,
  GetChatsFolder,
  SendMessageByIdChats,
} from "../../../Redux/Thunks/Admin/AiReportThunk";
import { useNavigate, useParams } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import { cancelRequest } from "../../../Services/ApiBase";
const AI_SQL_DATA_DOWNLOAD_END_POINT = `https://${
  import.meta.env.VITE_AI_REPORTS_API_URL
}/homecare/report/download-url`;
const serverType = `${import.meta.env.VITE_REACT_APP_SERVER_TYPE}`;

const AIReports = () => {
  const dispatch = useDispatch();
  const wsRef = useRef(null);
  const lastUserTextRef = useRef("");
  const messagesContainerRef = useRef(null);
  const { chatId } = useParams();
  const navigate = useNavigate();
  const [folders, setFolders] = useState([]);
  const [copiedId, setCopiedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isNewChat, setIsNewChat] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isWsLoading, setIsWsLoading] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const chatIdValue = chatId;
  const SideBarFolderLoading = useSelector(
    (state) => state?.ai_reports?.loading?.GetChatsFolder
  );
  const loggedInUserId = useSelector((state) => state?.auth?.profile);
  const chatMessages = useSelector(
    (state) => state?.ai_reports?.Folders_Chat_View_By_Id?.data || []
  );
  const organizationId = useSelector((state) => state?.auth?.profile?.OrgId);

  const [selectedChatUserId, setSelectedChatUserId] = useState(null);
  const [conversationName, setConversationName] = useState("");
  const [downloadLoading, setDownloadLoading] = useState(false);

  const fetchChatsFolder = async (query = searchQuery) => {
    try {
      const res = await dispatch(GetChatsFolder({ search: query })).unwrap();
      const dataArray = Array.isArray(res?.data) ? res.data : [];
      setFolders(dataArray);
    } catch (err) {
      console.error("Failed to fetch chats:", err);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchChatsFolder(searchQuery);
    }, 1000);
    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const normalizeMessage = (msg) => {
    if (typeof msg === "string") {
      try {
        msg = JSON.parse(msg);
      } catch {}
    }
    const base = {
      Id: msg.conversation_id,
      ConversationId: msg.conversation_id || msg.ConversationId,
      ChatId: chatIdValue,
      CreatedAt: msg.CreatedAt || new Date().toISOString(),
      UserId: msg.UserId || null,
      IsType: msg.IsType || 1,
      IsError: msg.IsError || false,
      Message: msg?.response?.text || "",
      AiText: null,
      FileLink: msg.FileLink || null,
      IsSave: msg.IsSave || 0,
      parsedResult: null,
    };
    if (msg.AiText) {
      if (typeof msg.AiText === "string") {
        try {
          const parsedAiText = JSON.parse(msg.AiText);
          if (parsedAiText && typeof parsedAiText === "object") {
            base.Message = parsedAiText.Message || msg.AiText;
            base.parsedResult = parsedAiText.parsedResult || null;
          } else {
            base.Message = msg.AiText;
          }
        } catch {
          base.Message = msg.AiText;
        }
      } else {
        base.Message = msg.AiText;
      }
    }
    if (msg.Message) {
      try {
        const parsed = JSON.parse(msg.Message);
        if (parsed?.result || Array.isArray(parsed)) {
          base.parsedResult = parsed.result || parsed;
          base.Message = msg.AiText || base.Message;
        } else {
          base.Message = msg.Message;
        }
      } catch {
        base.Message = msg.Message;
      }
    }
    if (msg.response?.tabular_data?.rows) {
      base.parsedResult = msg.response.tabular_data.rows;
      base.Message = msg.response.text || base.Message;
    }
    if (msg.response?.file_id) {
      base.FileLink = `${msg.response.file_id}`;
    }
    return base;
  };

  const activeChatId = useRef(null);

  const fetchMessages = async (id) => {
    setIsLoadingMessages(true);
    activeChatId.current = id;
    try {
      const res = await dispatch(FoldersChatViewById({ id, page: 1 })).unwrap();
      if (id !== activeChatId.current) {
        throw new Error("Stale API response, ignoring");
      }
      if (res?.data) {
        const normalized = res.data.map((msg) => normalizeMessage(msg));
        setMessages(normalized);
      }
    } catch (err) {
      console.error("Failed to fetch messages:", err);
      if (id === activeChatId.current) {
        setMessages([]);
      }
    } finally {
      if (id === activeChatId.current) setIsLoadingMessages(false);
    }
  };

  useEffect(() => {
    if (chatId) {
      setSelectedChat((prev) => ({ ...(prev || {}), ChatId: chatId }));
      setIsNewChat(false);
    } else if (!chatId) {
      setSelectedChat(null);
      setMessages([]);
      setIsNewChat(true);
    }
  }, [chatId]);

  useEffect(() => {
    if (chatId) {
      fetchMessages(chatId);
    }
  }, []);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const getChatId = folders?.map((folder) =>
      folder?.Conversations?.filter(
        (conversation) => conversation?.ChatId == chatId
      )
    )?.[0]?.[0]?.UserId;
    if (!getChatId) return;
    setSelectedChatUserId(getChatId);
  }, []);
  const handleChatSelect = async (chat) => {
    if (!chat) {
      cancelRequest("chat-by-id");
      setConversationName("");
      setSelectedChatUserId(null);
      const newChatId = chatIdValue;
      setSelectedChat({ ChatId: newChatId });
      setMessages([]);
      setIsNewChat(true);
      wsRef.current?.close();
      return;
    }
    if (selectedChat?.ChatId == chat?.ChatId) return;
    setSelectedChatUserId(chat?.UserId);
    setSelectedChat(chat);
    setIsNewChat(false);
    navigate(`/admin/ai-report/${chat?.ChatId}`, { replace: true });
    try {
      await fetchMessages(chat.ChatId);
    } catch (err) {
      console.error("Failed to fetch chat messages:", err);
    }
  };

  const createMessageHandler = (chatId) => {
    return async (event) => {
      const data = JSON.parse(event.data);
      const aiMessage = normalizeMessage(data.fullObject ?? data);
      setMessages((prev) => [...prev, aiMessage]);
      setIsWsLoading(false);
      try {
        await dispatch(
          SendMessageByIdChats({
            chatId,
            data: { aiResponse: data },
            buttonKey: "sendMessage",
          })
        ).unwrap();
        console.log("AI response sent successfully");
      } catch (err) {
        console.error("Error sending AI response:", err);
      }
    };
  };

  const webSocket = async (text) => {
    if (!text) return;
    let chatId = chatIdValue || uuidv4().toUpperCase();
    const currentChatId = chatId;
    if (isNewChat) {
      setFolders((prevFolders) => {
        let found = false;
        const updated = prevFolders.map((folder, index) => {
          const updatedConversations = folder?.Conversations?.map((conv) => {
            if (conv.ChatId === currentChatId) {
              found = true;
              return {
                ...conv,
                Messages: [
                  ...(conv.Messages || []),
                  {
                    Message: text,
                    IsType: 2,
                    CreatedAt: new Date().toISOString(),
                  },
                ],
              };
            }
            return conv;
          });
          if (!found && index === 0) {
            const newConv = {
              ChatId: currentChatId,
              ConversationName:
                text.length > 30 ? text.slice(0, 30) + "..." : text,
              UserId: loggedInUserId?.Id,
              UserName: loggedInUserId?.FirstName,
              IsSave: 0,
              Messages: [
                {
                  Message: text,
                  IsType: 2,
                  CreatedAt: new Date().toISOString(),
                },
              ],
            };
            found = true;
            return {
              ...folder,
              Conversations: [newConv, ...(folder.Conversations || [])],
              Count: (folder.Count || 0) + 1,
            };
          }
          if (
            found &&
            updatedConversations.some((c) => c.ChatId === currentChatId)
          ) {
            return {
              ...folder,
              Conversations: updatedConversations,
              Count: (folder.Count || 0) + 1,
            };
          }
          return folder;
        });
        return updated;
      });
    }
    if (chatId) {
      setSelectedChat({ ChatId: chatId });
      navigate(`/admin/ai-report/${chatId}`, { replace: true });
    }
    const userMessage = normalizeMessage({
      Id: Date.now().toString(),
      ChatId: chatId,
      UserId: loggedInUserId?.Id,
      IsType: 2,
      Message: text,
      CreatedAt: new Date().toISOString(),
    });
    setMessages((prev) => [...prev, userMessage]);
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      if (wsRef.current) wsRef.current.close();
      wsRef.current = new WebSocket(
        `wss://${
          import.meta.env.VITE_AI_REPORTS_API_URL
        }/homecare/chat/completions?organization_id=${organizationId}&server_type=${serverType}`
      );
      wsRef.current.onopen = () => wsRef.current.send(JSON.stringify({ text }));
      wsRef.current.onmessage = createMessageHandler(chatId);
    } else {
      wsRef.current.send(JSON.stringify({ text }));
      wsRef.current.onmessage = createMessageHandler(chatId);
    }
    navigate(`/admin/ai-report/${chatId}`, { replace: true });
    setIsWsLoading(true);
    await dispatch(
      SendMessageByIdChats({
        chatId,
        data: { UserText: text },
        buttonKey: "sendMessage",
      })
    ).unwrap();
    setIsNewChat(false);
    setIsWsLoading(false);
  };

  useEffect(() => {
    webSocket();
  }, []);

  const handleDownload = async (FileLink) => {
    try {
      setDownloadLoading(true);
      const resultAction = await axios.post(AI_SQL_DATA_DOWNLOAD_END_POINT, {
        file_id: FileLink,
      });
      if (resultAction) {
        const fileUrl = resultAction.data?.download_url;
        if (fileUrl) {
          const a = document.createElement("a");
          a.href = fileUrl;
          a.download = "";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setDownloadLoading(false);
        } else {
          console.error("No file URL found in response");
        }
      } else {
        console.error("Download thunk was rejected");
      }
    } catch (error) {
      console.error("Download failed", error);
      setDownloadLoading(false);
    } finally {
      setDownloadLoading(false);
    }
  };

  const handleCopy = async (msg) => {
    try {
      let textToCopy = "";
      if (msg.parsedResult && Array.isArray(msg.parsedResult)) {
        if (msg.parsedResult.length > 0) {
          const headers = Object.keys(msg.parsedResult[0]);
          textToCopy = headers.join(",") + "\n";
          msg.parsedResult.forEach((row) => {
            const values = headers.map((header) =>
              typeof row[header] === "string"
                ? `"${row[header]}"`
                : row[header] || ""
            );
            textToCopy += values.join(",") + "\n";
          });
        }
      } else if (typeof msg.Message === "string") {
        textToCopy = msg.Message;
      } else if (typeof msg.Message === "object") {
        textToCopy = JSON.stringify(msg.Message, null, 2);
      } else {
        textToCopy = String(msg.Message || "");
      }
      textToCopy = textToCopy.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = textToCopy;
        textArea.style.position = "absolute";
        textArea.style.left = "-9999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopiedId(msg.ConversationId || msg.Id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Copy failed:", err); 
    }
  };
  const sortedMessages = [...messages]?.sort(
    (a, b) => new Date(a.CreatedAt) - new Date(b.CreatedAt)
  );

  useEffect(() => {
    if (!folders?.length || !chatId) return;
    const findData = folders
      .flatMap((folder) => folder.Conversations || [])
      .find((conv) => conv.ChatId === chatId);
    if (
      findData &&
      findData.ConversationName &&
      findData.ConversationName !== conversationName
    ) {
      setConversationName(findData?.ConversationName);
    }
  }, [chatId, folders]);

  const isChatOwner =
    selectedChatUserId == null
      ? true
      : selectedChatUserId == loggedInUserId?.Id;

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="flex rounded-lg overflow-hidden h-[75vh] shadow-lg my-3">
          <AIReportSidebar
            handleChatSelect={handleChatSelect}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedChat={selectedChat}
            loggedInUserId={loggedInUserId?.Id}
            folders={folders}
            fetchChatsFolder={fetchChatsFolder}
            SideBarFolderLoading={SideBarFolderLoading}
            onRenameSuccess={(newName) => setConversationName(newName)}
          />
          <div className="flex-1 relative max-w-[75%] flex flex-col bg-white bg-opacity-95 backdrop-blur-xl">
            <div className="px-6 py-2 bg-white text-white flex justify-between items-center border-bottom shadow-lg border-gray-200 border-opacity-50">
              <h1 className="text-xl text-theme-red font-semibold m-0">
                {console.log("conversationName", conversationName)}
                {conversationName || "New Chat"}
              </h1>
              <div className="flex items-center gap-3">
                <button
                  className="bg-success-new text-white px-3 py-1 rounded hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  onClick={() => setIsModalOpen(true)}
                  disabled={!sortedMessages[0]?.UserId || !isChatOwner}
                >
                  <i className="ri-save-line"></i> Save Chat
                </button>
              </div>
            </div>
            <div
              ref={messagesContainerRef}
              className="flex-1 relative overflow-y-auto p-6 bg-gradient-to-br from-gray-50 to-indigo-50"
            >
              {isLoadingMessages ? (
                <div className="absolute w-[100%] top-0 left-0 z-10 bg-white  flex justify-center items-center h-100">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                </div>
              ) : sortedMessages.length > 0 ? (
                sortedMessages?.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`mb-3 flex ${
                      msg.IsType === 2 ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`relative px-6 py-2 rounded-3xl max-w-[90%] shadow-lg ${
                        msg.IsType == 2
                          ? "bg-info-new text-white rounded-br-sm"
                          : msg.IsError
                          ? "bg-red-100 border-2 border-red-200 rounded-bl-sm"
                          : "bg-white border-2 border-indigo-100 rounded-bl-sm backdrop-blur-sm"
                      }`}
                    >
                      {msg.IsType == 1 && (
                        <div className="flex gap-2 mb-1 justify-end">
                          {!msg?.Message && (
                            <>
                              <button
                                className="text-xs px-2 py-1 text-gray-500 rounded flex items-center gap-1 hover:bg-gray-100"
                                onClick={() => handleCopy(msg)}
                              >
                                {copiedId ==
                                (msg.ConversationId || msg.conversation_id) ? (
                                  <>
                                    <i className="ri-check-line text-green-600 text-lg"></i>{" "}
                                    Copied!
                                  </>
                                ) : (
                                  <>
                                    <i className="ri-file-copy-line text-lg"></i>{" "}
                                    Copy
                                  </>
                                )}
                              </button>
                              <button
                                onClick={() => handleDownload(msg.FileLink)}
                                disabled={downloadLoading}
                                className={`text-xs px-2 py-1 text-gray-500 rounded flex items-center gap-1 hover:bg-gray-100 ${
                                  downloadLoading
                                    ? "opacity-50 pointer-events-none"
                                    : ""
                                }`}
                              >
                                <span>
                                  {downloadLoading ? (
                                    <span
                                      className="spinner-border spinner-border-sm text-gray-500"
                                      role="status"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <i className="ri-download-line text-lg" />
                                  )}
                                </span>
                                <span>
                                  {downloadLoading
                                    ? "Downloading..."
                                    : "Download"}
                                </span>
                              </button>
                            </>
                          )}
                        </div>
                      )}
                      {msg.IsType == 1 ? (
                        <div
                          className={`leading-relaxed ${
                            msg.IsError ? "text-red-700" : "text-black"
                          }`}
                        >
                          {msg.parsedResult &&
                          Array.isArray(msg.parsedResult) ? (
                            <div className="overflow-x-auto mt-2">
                              <table className="table-auto border border-gray-300 w-full text-sm text-left">
                                <thead className="bg-gray-100">
                                  <tr>
                                    {Object.keys(msg.parsedResult[0] || {}).map(
                                      (key) => (
                                        <th
                                          key={key}
                                          className="px-3 py-1 border border-gray-300 capitalize"
                                        >
                                          {key}
                                        </th>
                                      )
                                    )}
                                  </tr>
                                </thead>
                                <tbody>
                                  {msg.parsedResult
                                    .slice(0, 10)
                                    .map((row, idx) => (
                                      <tr key={idx}>
                                        {Object.keys(row).map((key) => (
                                          <td
                                            key={key}
                                            className="px-3 py-1 border border-gray-300"
                                          >
                                            {row[key] ?? "-"}
                                          </td>
                                        ))}
                                      </tr>
                                    ))}
                                </tbody>
                              </table>
                            </div>
                          ) : (
                            <div className="mt-1 text-gray-700 whitespace-pre-wrap">
                              {msg.Message}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="leading-relaxed text-white">
                          {msg.Message}
                        </div>
                      )}
                      <div
                        className={`text-xs mt-1 ${
                          msg.IsType == 2
                            ? "text-blue-100"
                            : msg.IsError
                            ? "text-red-400"
                            : "text-gray-500"
                        }`}
                      >
                        {new Date(msg.CreatedAt).toLocaleTimeString([], {
                          hour: "numeric",
                          minute: "2-digit",
                          hour12: true,
                        })}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex justify-center items-center h-full text-gray-500">
                  Start Typing your first message...
                </div>
              )}
              {isWsLoading && (
                <div className="mb-3 flex justify-start">
                  <div className="flex space-x-1">
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                  </div>
                </div>
              )}
            </div>
            <AIReportInputBox
              isChatOwner={isChatOwner}
              setLastUserTextParent={(txt) => (lastUserTextRef.current = txt)}
              webSocket={webSocket}
            />
          </div>
          <AIReportModel
            isOpen={isModalOpen}
            selectedChat={selectedChat}
            onClose={() => setIsModalOpen(false)}
            fetchChatsFolder={fetchChatsFolder}
            folders={folders}
          />
        </div>
      </div>
    </div>
  );
};

export default AIReports;
