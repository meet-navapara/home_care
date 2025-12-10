import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteChatFolder,
  deleteFolder,
  RenameChatFolder,
} from "../../../Redux/Thunks/Admin/AiReportThunk";
import AIReportDeleteModel from "./AIReportDeleteModel";
import { useNavigate, useParams } from "react-router-dom";

export default function AIReportSidebar({
  handleChatSelect,
  searchQuery,
  setSearchQuery,
  selectedChat,
  folders,
  fetchChatsFolder,
  loggedInUserId,
  SideBarFolderLoading,
  onRenameSuccess,
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const dropdownRefs = useRef({});
  const { chatId: paramChatId } = useParams();
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [openFolders, setOpenFolders] = useState([]);
  const [renameChatId, setRenameChatId] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [chatToDelete, setChatToDelete] = useState(null);
  const [deletingFolderId, setDeletingFolderId] = useState(null);
  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.deleteChat
  );
  const renameBtnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.renameChat
  );

  const toggleFolder = (folderId) => {
    setOpenFolders((prev) =>
      prev.includes(folderId)
        ? prev.filter((id) => id != folderId)
        : [...prev, folderId]
    );
  };

  const handleDelete = async (chatId) => {
    try {
      await dispatch(
        deleteChatFolder({ id: chatId, buttonKey: "deleteChat" })
      ).unwrap();
      document.getElementById("delete-folder-close")?.click();
      fetchChatsFolder();
      onRenameSuccess(renameValue);
      setOpenDropdownId(null);
      handleChatSelect(null);
      navigate("/admin/ai-report", { replace: true });
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };
  const openDeleteModal = (chat) => {
    setChatToDelete(chat);
  };

  const handleRename = async (chatId) => {
    if (!renameValue.trim()) return;
    try {
      await dispatch(
        RenameChatFolder({
          id: chatId,
          data: { ConversationName: renameValue },
          buttonKey: "renameChat",
        })
      ).unwrap();
      onRenameSuccess(renameValue);
      fetchChatsFolder();
      setRenameChatId(null);
      setRenameValue("");
      setOpenDropdownId(null);
    } catch (err) {
      console.error("Rename failed:", err);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        openDropdownId &&
        dropdownRefs.current[openDropdownId] &&
        !dropdownRefs.current[openDropdownId].contains(event.target)
      ) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openDropdownId]);

  useEffect(() => {
    if (paramChatId && folders.length > 0) {
      for (const folder of folders) {
        const chat = folder.Conversations?.find(
          (c) => c.ChatId === paramChatId
        );
        if (chat) {
          if (!openFolders.includes(folder.FolderId)) {
            setOpenFolders((prev) => [...prev, folder.FolderId]);
          }
          break;
        }
      }
    }
  }, [paramChatId, folders]);

  const handleDeleteFolder = async (folderId, folderObj) => {
    try {
      setDeletingFolderId(folderId);
      await dispatch(deleteFolder({ id: folderId })).unwrap();
      fetchChatsFolder();
      navigate("/admin/ai-report", { replace: true });
    } catch (err) {
      console.error("Folder delete failed:", err);
    } finally {
      setDeletingFolderId(null);
    }
  };

  return (
    <>
      <div className="w-80 bg-white bg-opacity-95 backdrop-blur-xl border-r border-white border-opacity-30 flex flex-col">
        <div className="px-3 py-2 bg-success-new text-white flex items-center justify-between gap-2">
          <h2 className="text-xl text-white mb-0">
            <i className="ri-robot-2-line text-xl"></i> AI Assistant
          </h2>
        </div>
        <div className="py-3 px-2 border-b items-center border border-gray-200 border-opacity-50">
          <div className="relative flex items-center">
            <i className="ri-search-line absolute z-10 text-gray-400 text-lg right-4"></i>
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              maxLength={100}
              className="w-full ps-4 form-control form-control-sm pe-10 py-2 bg-white bg-opacity-90 border-1 rounded-full focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 transform"
            />
          </div>
        </div>
        <div className="border-b items-center border-top-0 mb-3 border border-gray-200 border-opacity-50">
          <div className="relative flex items-center">
            <button
              className="btn btn-sm bg-[#fff] text-[15px] font-semibold hover:bg-gray-100 py-2 w-100 text-theme-red flex items-center"
              onClick={(e) => {
                e.stopPropagation();
                handleChatSelect(null);
                navigate("/admin/ai-report", { replace: true });
              }}
            >
              <i className="ri-add-line text-xl mr-2"></i> New Chat
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto pt-1 p-3 max-h-[calc(75vh-100px)] min-h-[150px]">
          <label htmlFor="my-drawer" className="label">
            Chats
          </label>
          {SideBarFolderLoading || SideBarFolderLoading == undefined ? (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
          ) : folders?.length > 0 ? (
            folders?.map((folderObj, index) => {
              const isOpen = openFolders.includes(folderObj.FolderId);
              const chatsInFolder = folderObj.Conversations || [];
              return (
                <div key={folderObj.FolderId} className="mb-2">
                  <div
                    className="flex items-center cursor-pointer pl-2 pt-2 pb-1 text-[14px] group"
                    onClick={() => toggleFolder(folderObj.FolderId)}
                    style={{ userSelect: "none" }}
                  >
                    <span
                      className={`transition-transform duration-200 mr-2 text-base ${
                        isOpen ? "rotate-90" : ""
                      }`}
                    >
                      <i className="ri-arrow-right-s-line"></i>
                    </span>
                    <i className="ri-folder-fill mr-1"></i>
                    {folderObj.FolderName}
                    <div className="ml-auto flex items-center gap-2">
                      <span className="text-xs rounded px-2 py-[2px] bg-gray-100 text-gray-600 group-hover:bg-gray-200">
                        {folderObj.Count}
                      </span>
                      {index == 0 ? (
                        ""
                      ) : (
                        <button
                          className="text-xs rounded px-1 py-1 bg-gray-100 text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteFolder(folderObj.FolderId, folderObj);
                          }}
                          {...(folderObj.UserId !== loggedInUserId && {
                            "data-tooltip":
                              "You don't have permission to delete this folder.",
                          })}
                          disabled={
                            deletingFolderId === folderObj.FolderId ||
                            folderObj.FolderName.toLowerCase() === "default" ||
                            folderObj.UserId !== loggedInUserId
                          }
                        >
                          {deletingFolderId === folderObj.FolderId ? (
                            <span
                              className="spinner-border spinner-border-sm text-green-600"
                              role="status"
                            ></span>
                          ) : (
                            <i className="ri-delete-bin-line"></i>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                  {isOpen && chatsInFolder.length > 0 && (
                    <div className="pt-1 pb-2">
                      {chatsInFolder.map((chat) => {
                        const lastUserMessage = [...chat?.Messages]
                          .reverse()
                          .find((msg) => msg.IsType == 2);

                        return (
                          <div
                            key={chat.ChatId}
                            className={`relative my-2 rounded ${
                              selectedChat?.ChatId === chat.ChatId
                                ? "bg-info-new text-white shadow-lg scale-105"
                                : "bg-white bg-opacity-70 border-opacity-50 border border-white"
                            } ${
                              openDropdownId == chat.ChatId
                                ? "z-[9999]"
                                : "z-[1]"
                            }`}
                          >
                            {renameChatId === chat.ChatId ? (
                              <div className="flex items-center gap-2 bg-info-new text-white rounded-lg px-3 py-2 w-full">
                                <input
                                  value={renameValue}
                                  maxLength={30}
                                  onChange={(e) =>
                                    setRenameValue(e.target.value)
                                  }
                                  className="flex-1 px-2 py-1 rounded text-black text-sm outline-none"
                                />
                                <button
                                  onClick={() => handleRename(chat.ChatId)}
                                  className="bg-white text-green-600 rounded p-1 hover:bg-green-100"
                                  disabled={renameBtnLoader}
                                >
                                  {renameBtnLoader ? (
                                    <span
                                      className="spinner-border spinner-border-sm text-green-600"
                                      role="status"
                                    ></span>
                                  ) : (
                                    <i className="ri-check-line"></i>
                                  )}
                                </button>
                                <button
                                  onClick={() => {
                                    setRenameChatId(null);
                                    setRenameValue("");
                                  }}
                                  className="bg-white text-red-600 rounded p-1 hover:bg-red-100"
                                  disabled={renameBtnLoader}
                                >
                                  <i className="ri-close-line"></i>
                                </button>
                              </div>
                            ) : (
                              <div
                                onClick={() => handleChatSelect(chat)}
                                className="py-2 px-3 border rounded-sm cursor-pointer group"
                              >
                                <div>
                                  <div
                                    className={`font-semibold text-sm mb-1 ${
                                      selectedChat?.ChatId === chat.ChatId
                                        ? "text-white"
                                        : "text-gray-800"
                                    }`}
                                  >
                                    {chat.ConversationName
                                      ? chat.ConversationName.length > 30
                                        ? chat.ConversationName.substring(
                                            0,
                                            30
                                          ) + "..."
                                        : chat.ConversationName
                                      : "Untitled"}
                                  </div>
                                  <div
                                    className={`text-xs truncate ${
                                      selectedChat?.ChatId == chat.ChatId
                                        ? "text-white"
                                        : "text-gray-600"
                                    }`}
                                  >
                                    {lastUserMessage
                                      ? lastUserMessage.Message
                                      : "No messages"}
                                  </div>
                                  <div
                                    className={`text-xs truncate ${
                                      selectedChat?.ChatId == chat.ChatId
                                        ? "text-white"
                                        : "text-dark"
                                    } text-gray-600`}
                                  >
                                    Created By : {chat.UserName}
                                  </div>
                                  <div className="text-[10px] mt-1 flex items-center gap-2">
                                    <span
                                      className={
                                        chat.Publish === 1
                                          ? "bg-green-100 px-2 text-black rounded-full"
                                          : "bg-gray-200 px-2 text-black rounded-full"
                                      }
                                    >
                                      {chat.Publish === 1
                                        ? "public"
                                        : "private"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                            {renameChatId !== chat.ChatId &&
                              chat.UserId === loggedInUserId && (
                                <div
                                  className="absolute top-0 right-0"
                                  ref={(el) =>
                                    (dropdownRefs.current[chat.ChatId] = el)
                                  }
                                >
                                  <button
                                    className={`p-1 ${
                                      openDropdownId === chat.ChatId
                                        ? "text-white"
                                        : ""
                                    }`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenDropdownId(
                                        openDropdownId === chat.ChatId
                                          ? null
                                          : chat.ChatId
                                      );
                                    }}
                                  >
                                    <i className="ri-more-2-fill text-lg"></i>
                                  </button>
                                  <div
                                    className={`absolute right-0 mt-1 w-32 bg-white shadow-lg rounded-md border border-gray-200 transform transition-all duration-300 ease-out origin-top ${
                                      openDropdownId === chat.ChatId
                                        ? "opacity-100 scale-100 translate-y-0"
                                        : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                                    }`}
                                  >
                                    <ul>
                                      <li>
                                        <button
                                          onClick={() => {
                                            setRenameChatId(chat.ChatId);
                                            setRenameValue(
                                              chat.ConversationName
                                            );
                                            setOpenDropdownId(null);
                                          }}
                                          className="w-full text-left px-3 py-2 text-sm text-dark hover:bg-gray-100 flex items-center gap-2"
                                        >
                                          <i className="ri-edit-line"></i>{" "}
                                          Rename
                                        </button>
                                      </li>
                                      <li>
                                        <button
                                          onClick={() => {
                                            openDeleteModal(chat);
                                            setOpenDropdownId(null);
                                          }}
                                          data-bs-toggle="modal"
                                          data-bs-target="#chat-folder-delete"
                                          className="w-full text-left px-3 py-2 text-sm text-dark hover:bg-gray-100 flex items-center gap-2"
                                        >
                                          <i className="ri-delete-bin-line"></i>{" "}
                                          Delete
                                        </button>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                  <hr className="my-2 border-gray-500" />
                </div>
              );
            })
          ) : (
            <div className="text-center text-gray-500 text-sm py-6">
              No chats found
            </div>
          )}
        </div>
      </div>
      <AIReportDeleteModel
        handleDelete={handleDelete}
        btnLoader={btnLoader}
        chatToDelete={chatToDelete}
      />
    </>
  );
}
