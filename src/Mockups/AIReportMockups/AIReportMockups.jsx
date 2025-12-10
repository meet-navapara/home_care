import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Yup schema
const saveSchema = yup.object().shape({
  saveTitle: yup
    .string()
    .trim()
    .required("Conversation name is required")
    .max(40, "Max 40 characters allowed"),
  newFolderInput: yup.string().when("selectedFolderId", {
    is: (val) => val === -1,
    then: (rule) =>
      rule.trim().required("Folder name required").max(28, "Max 28 chars only"),
  }),
});

const AIReports = () => {
  const [messages, setMessages] = useState([
    // ... same messages as before
    {
      id: 1,
      content:
        "I need help creating a comprehensive project timeline for a web development project. Can you guide me through the process?",
      sender: "user",
      timestamp: new Date(),
    },
    {
      id: 2,
      content: `I'd be happy to help you create a comprehensive project timeline! Let me break this down into key phases:

**Phase 1: Planning & Discovery (Week 1-2)**
• Requirements gathering
• User research and personas  
• Technical architecture planning
• Resource allocation

**Phase 2: Design (Week 3-4)**
• Wireframing
• UI/UX design
• Design system creation
• Client feedback and revisions

**Phase 3: Development (Week 5-10)**  
• Frontend development
• Backend development
• Database setup
• API integration

Would you like me to elaborate on any specific phase or discuss timeline adjustments based on your project scope?`,
      sender: "ai",
      timestamp: new Date(),
    },
    {
      id: 3,
      content:
        "This looks great! Can you also include testing phases and deployment steps?",
      sender: "user",
      timestamp: new Date(),
    },
    {
      id: 4,
      content: `Absolutely! Here are the additional phases:

**Phase 4: Testing (Week 11-12)**
• Unit testing
• Integration testing
• User acceptance testing (UAT)
• Performance testing
• Security testing
• Cross-browser compatibility testing

**Phase 5: Deployment & Launch (Week 13-14)**
• Production environment setup
• Database migration
• DNS configuration
• SSL certificate installation
• Go-live deployment
• Post-launch monitoring

**Phase 6: Post-Launch Support (Week 15+)**
• Bug fixes and patches
• Performance monitoring
• User feedback collection
• Feature enhancements
• Documentation updates

This gives you a solid 14-week timeline with ongoing support. Would you like me to create a detailed breakdown with specific milestones and deliverables?`,
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  // Folders state
  const [folders, setFolders] = useState([
    { id: 1, name: "Default" },
    { id: 2, name: "Work" },
    { id: 3, name: "Personal" },
  ]);
  const [visibility, setVisibility] = useState("private");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [savedChats, setSavedChats] = useState([
    {
      id: 1,
      title: "Project Planning",
      preview: "How to create a comprehensive project timeline...",
      isActive: true,
      savedAt: new Date(),
      folderId: 1,
      folder: "Default",
      visibility: "private",
    },
    {
      id: 2,
      title: "Data Analysis",
      preview: "Help me analyze this dataset and find patterns...",
      isActive: false,
      savedAt: new Date(),
      folderId: 1,
      folder: "Default",
      visibility: "private",
    },
    {
      id: 3,
      title: "Creative Writing",
      preview: "Write a story about a mysterious island...",
      isActive: false,
      savedAt: new Date(),
      folderId: 3,
      folder: "Personal",
      visibility: "public",
    },
    {
      id: 4,
      title: "Code Review",
      preview: "Please review this Python function for bugs...",
      isActive: false,
      savedAt: new Date(),
      folderId: 2,
      folder: "Work",
      visibility: "private",
    },
    {
      id: 5,
      title: "Marketing Strategy",
      preview: "Develop a social media marketing plan...",
      isActive: false,
      savedAt: new Date(),
      folderId: 2,
      folder: "Work",
      visibility: "public",
    },
  ]);

  const [currentInput, setCurrentInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentChatTitle, setCurrentChatTitle] = useState("Project Planning");
  const [notification, setNotification] = useState("");
  const [editingChatId, setEditingChatId] = useState(null);
  const [renameInputValue, setRenameInputValue] = useState("");
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [copiedMessageId, setCopiedMessageId] = useState(null);

  // /-------------React Hook Form---------
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(saveSchema),
    defaultValues: {
      saveTitle: "",
      selectedFolderId: 1,
      newFolderInput: "",
    },
  });
  const selectedFolderId = watch("selectedFolderId");
  const newFolderInput = watch("newFolderInput");

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [currentInput]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.bootstrap) {
      const dropdownElementList = document.querySelectorAll(".dropdown-toggle");
      const dropdownList = [...dropdownElementList].map(
        (dropdownToggleEl) =>
          new window.bootstrap.Dropdown(dropdownToggleEl, {
            popperConfig: {
              placement: "right-start",
              modifiers: [
                {
                  name: "preventOverflow",
                  options: {
                    boundary: document.body,
                  },
                },
                {
                  name: "offset",
                  options: {
                    offset: [5, 0],
                  },
                },
              ],
            },
          })
      );

      return () => {
        dropdownList.forEach((dropdown) => {
          if (dropdown && typeof dropdown.dispose === "function") {
            dropdown.dispose();
          }
        });
      };
    }
  }, [savedChats, openDropdownId]);

  const handleSendMessage = () => {
    if (!currentInput.trim()) return;
    const newMessage = {
      id: messages.length + 1,
      content: currentInput,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
    setCurrentInput("");
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        content:
          "Thanks for your message! I'm processing your request and will provide a detailed response shortly.",
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const startNewChat = () => {
    setMessages([]);
    setCurrentChatTitle("New Conversation");
    setSavedChats((prev) => prev.map((chat) => ({ ...chat, isActive: false })));
  };

  const switchChat = (chatId) => {
    setSavedChats((prev) =>
      prev.map((chat) => ({
        ...chat,
        isActive: chat.id === chatId,
      }))
    );
    const selectedChat = savedChats.find((chat) => chat.id === chatId);
    if (selectedChat) {
      setCurrentChatTitle(selectedChat.title);
    }
  };

  // Save Chat using React Hook Form & Yup
  const onSaveSubmit = (data) => {
    let folderId = Number(data.selectedFolderId);
    let folderName = folders.find((f) => f.id === folderId)?.name || "";

    // If New Folder
    if (folderId === -1 && data.newFolderInput.trim()) {
      folderId = folders.length + 1;
      folderName = data.newFolderInput.trim();
      setFolders([...folders, { id: folderId, name: folderName }]);
    }

    const newChat = {
      id: savedChats.length + 1,
      title: data.saveTitle,
      preview: `Saved conversation - ${new Date().toLocaleDateString()}`,
      isActive: false,
      savedAt: new Date(),
      folderId: folderId,
      folder: folderName,
      visibility: visibility,
    };

    setSavedChats((prev) => [newChat, ...prev]);
    setIsModalOpen(false);
    reset({ saveTitle: "", selectedFolderId: 1, newFolderInput: "" });
    setVisibility("private");
    showNotification("✅ Conversation saved successfully!");
  };

  const downloadSingleMessage = (message) => {
    let csvContent = "Message Type,Content,Timestamp\n";
    const type = message.sender === "user" ? "User" : "AI";
    const content = message.content.replace(/"/g, '""').replace(/\n/g, " ");
    const timestamp = message.timestamp.toLocaleString();
    csvContent += `"${type}","${content}","${timestamp}"\n`;

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `chat_message_${message.id}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);

    showNotification("📥 Message downloaded successfully!");
  };

  const copyMessageToClipboard = (message) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(message.content)
        .then(() => {
          setCopiedMessageId(message.id);
          showNotification("📋 Message copied to clipboard!");
          if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
          copyTimeoutRef.current = setTimeout(() => {
            setCopiedMessageId(null);
          }, 2000);
        })
        .catch(() => fallbackCopyTextToClipboard(message.content, message.id));
    } else {
      fallbackCopyTextToClipboard(message.content, message.id);
    }
  };

  function fallbackCopyTextToClipboard(text, messageId) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      document.execCommand("copy");
      setCopiedMessageId(messageId);
      showNotification("📋 Message copied to clipboard!");
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = setTimeout(() => {
        setCopiedMessageId(null);
      }, 2000);
    } catch (err) {
      showNotification("❌ Could not copy message");
    }
    document.body.removeChild(textArea);
  }

  const startRenamingChat = (chatId, currentTitle) => {
    setEditingChatId(chatId);
    setRenameInputValue(currentTitle);
    setOpenDropdownId(null);
  };

  const handleRenameChat = (chatId) => {
    const trimmed = renameInputValue.trim();
    if (!trimmed) return;
    setSavedChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId ? { ...chat, title: trimmed } : chat
      )
    );
    setEditingChatId(null);
    showNotification("✏️ Chat renamed!");
    setOpenDropdownId(null);
  };

  const handleDeleteChat = (chatId) => {
    setSavedChats((prev) => prev.filter((chat) => chat.id !== chatId));
    showNotification("🗑️ Chat deleted!");
    if (savedChats.find((chat) => chat.id === chatId)?.isActive) {
      setCurrentChatTitle("New Conversation");
      setMessages([]);
    }
    setOpenDropdownId(null);
  };

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => setNotification(""), 3000);
  };

  const filteredChats = savedChats.filter(
    (chat) =>
      chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatMessageContent = (content) => {
    return content.split("\n").map((line, index) => {
      if (line.startsWith("**") && line.endsWith("**")) {
        return (
          <div key={index} className="font-semibold text-theme-red mt-3 mb-2">
            {line.replace(/\*\*/g, "")}
          </div>
        );
      }
      if (line.startsWith("•")) {
        return (
          <div key={index} className="ml-4 text-sm text-gray-600 mb-1">
            {line}
          </div>
        );
      }
      if (line.includes("📅")) {
        return (
          <div
            key={index}
            className="mt-4 p-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg"
          >
            <div className="text-indigo-800 font-medium">{line}</div>
          </div>
        );
      }
      return (
        line && (
          <div key={index} className="mb-2">
            {line}
          </div>
        )
      );
    });
  };

  // Folders Accordion Open State
  const [openFolders, setOpenFolders] = useState([folders[0]?.id]);

  const toggleFolder = (folderId) => {
    setOpenFolders((prev) =>
      prev.includes(folderId)
        ? prev.filter((id) => id !== folderId)
        : [...prev, folderId]
    );
  };

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="flex rounded-lg overflow-hidden h-[75vh] shadow-lg my-3">
          {/* Sidebar */}
          <div className="w-80 bg-white bg-opacity-95 backdrop-blur-xl border-r border-white border-opacity-30 flex flex-col">
            {/* Sidebar Header */}
            <div className="px-3 py-2 bg-success-new text-white flex items-center justify-between gap-2">
              <h2 className="text-xl text-white mb-0">
                <i className="ri-robot-2-line text-xl"></i> AI Assistant
              </h2>
            </div>
            {/* Search */}
            <div className="py-3 px-2 border-b items-center border border-gray-200 border-opacity-50">
              <div className="relative flex items-center">
                <i className="ri-search-line absolute z-10 text-gray-400 text-lg right-4"></i>
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full ps-4 form-control form-control-sm pe-10 py-2 bg-white bg-opacity-90 border-1 rounded-full focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 transition-all duration-300 transform"
                />
              </div>
            </div>
            <div className="border-b items-center border-top-0 mb-3 border border-gray-200 border-opacity-50">
              <div className="relative flex items-center">
                <button
                  onClick={startNewChat}
                  className="btn btn-sm bg-[#fff] text-[15px] font-semibold hover:bg-gray-100 py-2 w-100 text-theme-red flex items-center"
                >
                  <i className="ri-add-line text-xl mr-2"></i> New Chat
                </button>
              </div>
            </div>
            {/* Chat History - Group by Folder */}
            <div className="flex-1 overflow-y-auto pt-1 p-3 max-h-[calc(75vh-100px)] min-h-[150px]">
              <label htmlFor="my-drawer" className="label">
                Chats
              </label>
              {/* Accordion Folders / Sidebar */}
              {folders.map((folderObj) => {
                const isOpen = openFolders.includes(folderObj.id);
                const chatsInFolder = filteredChats.filter(
                  (chat) => chat.folderId === folderObj.id
                );

                return (
                  <div key={folderObj.id} className="mb-2">
                    <div
                      className="flex items-center cursor-pointer pl-2 pt-2 pb-1  text-[14px] select-none group"
                      onClick={() => toggleFolder(folderObj.id)}
                    >
                      <span
                        className={`transition-transform duration-200 mr-2 text-base ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      >
                        <i className="ri-arrow-right-s-line"></i>
                      </span>
                      <i className="ri-folder-fill mr-1"></i> {folderObj.name}
                      <span className="ml-auto text-xs rounded px-2 py-[2px] bg-gray-100 text-gray-600 group-hover:bg-gray-200">
                        {chatsInFolder.length}
                      </span>
                    </div>
                    {/* Accordion open: chats list dikhao */}
                    {isOpen && chatsInFolder.length > 0 && (
                      <div className="pt-1 pb-2">
                        {chatsInFolder.map((chat, i) => (
                          <div
                            key={chat.id}
                            className={`relative py-2 px-3 my-2 rounded cursor-pointer group transition-all duration-300 transform hover:translate-x-2 hover:shadow-lg border border-white border-opacity-50 ${
                              chat.isActive
                                ? "bg-info-new text-white shadow-lg scale-105"
                                : "bg-white bg-opacity-70 hover:bg-opacity-90 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50"
                            } ${
                              openDropdownId === chat.id ? "z-[9999]" : "z-[1]"
                            }`}
                          >
                            {editingChatId === chat.id ? (
                              <div className="flex items-center gap-2">
                                <input
                                  value={renameInputValue}
                                  onChange={(e) =>
                                    setRenameInputValue(e.target.value)
                                  }
                                  onBlur={() => handleRenameChat(chat.id)}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter")
                                      handleRenameChat(chat.id);
                                    if (e.key === "Escape")
                                      setEditingChatId(null);
                                  }}
                                  className="form-control w-[70%] form-control-sm"
                                  autoFocus
                                />
                                <button
                                  title="Save rename"
                                  className="text-green-600 bg-white rounded p-1 border"
                                  onClick={() => handleRenameChat(chat.id)}
                                >
                                  <i className="ri-check-line" />
                                </button>
                                <button
                                  title="Cancel"
                                  className="text-gray-400 bg-white rounded p-1 border"
                                  onClick={() => setEditingChatId(null)}
                                >
                                  <i className="ri-close-line" />
                                </button>
                              </div>
                            ) : (
                              <div onClick={() => switchChat(chat.id)}>
                                <div
                                  className={`font-semibold text-sm mb-1 ${
                                    chat.isActive
                                      ? "text-white"
                                      : "text-gray-800"
                                  }`}
                                >
                                  {chat.title}
                                </div>
                                <div
                                  className={`text-xs truncate ${
                                    chat.isActive
                                      ? "opacity-90"
                                      : "text-gray-600"
                                  }`}
                                >
                                  {chat.preview}
                                </div>
                                <div className="text-[10px] mt-1 flex items-center gap-2">
                                  <span
                                    className={
                                      chat.visibility === "private"
                                        ? "bg-gray-200 px-2 text-black rounded-full"
                                        : "bg-green-100 px-2 text-black rounded-full"
                                    }
                                  >
                                    {chat.visibility}
                                  </span>
                                </div>
                              </div>
                            )}

                            {editingChatId !== chat.id && (
                              <div className="dropdown position-absolute top-0 right-0">
                                {/* Dropdown button and menu as before */}
                                <button
                                  className={`btn btn-sm right-0 ${
                                    chat.isActive
                                      ? "text-white"
                                      : "text-gray-800"
                                  } text-gray-600 top-0 bg-opacity-90 p-1 border-0 dropdown-toggle`}
                                  type="button"
                                  data-bs-toggle="dropdown"
                                  aria-expanded={openDropdownId === chat.id}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (openDropdownId === chat.id) {
                                      setOpenDropdownId(null);
                                    } else {
                                      setOpenDropdownId(chat.id);
                                      const currentOpen =
                                        document.querySelector(
                                          `[data-bs-toggle="dropdown"][aria-expanded="true"]`
                                        );
                                      if (
                                        currentOpen &&
                                        currentOpen !== e.currentTarget
                                      ) {
                                        new window.bootstrap.Dropdown(
                                          currentOpen
                                        ).hide();
                                      }
                                    }
                                  }}
                                >
                                  <i className="ri-more-2-fill text-lg"></i>
                                </button>
                                <ul className="dropdown-menu dropdown-menu-top shadow-lg">
                                  <li>
                                    <button
                                      className="dropdown-item d-flex align-items-center gap-2"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        startRenamingChat(chat.id, chat.title);
                                        setOpenDropdownId(null);
                                      }}
                                    >
                                      <i className="ri-edit-line"></i> Rename
                                    </button>
                                  </li>
                                  <li>
                                    <button
                                      className="dropdown-item d-flex align-items-center gap-2"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteChat(chat.id);
                                        setOpenDropdownId(null);
                                      }}
                                    >
                                      <i className="ri-delete-bin-line"></i>{" "}
                                      Delete
                                    </button>
                                  </li>
                                </ul>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    <hr className="my-2 border-gray-500" />
                  </div>
                );
              })}
            </div>
          </div>
          {/* Main Chat Area */}
          <div className="flex-1 relative flex flex-col bg-white bg-opacity-95 backdrop-blur-xl">
            {/* Chat Header */}
            <div className="px-6 py-2 bg-white text-white flex justify-between items-center border-bottom shadow-lg border-gray-200 border-opacity-50">
              <h1 className="text-xl text-theme-red m-0">{currentChatTitle}</h1>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className={`bg-success-new text-white px-3 py-1 rounded ${
                    messages.length === 0
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-green-700"
                  }`}
                  disabled={messages.length === 0}
                >
                  <i className="ri-save-line"></i> Save Chat
                </button>
              </div>
            </div>
            {/* Messages Area */}
            <div className="flex-1 relative overflow-y-auto p-6 bg-gradient-to-br from-gray-50 to-indigo-50">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-gray-500">
                    <div className="text-6xl relative h-16 flex justify-center">
                      <i className="ri-rocket-2-fill absolute text-info-new transform rotate-45"></i>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      Start a New Conversation
                    </h3>
                    <p className="text-gray-400">
                      Type your message below to begin chatting with AI
                    </p>
                  </div>
                </div>
              ) : (
                messages.map((message) => (
                  <div
                    key={message.id}
                    className={`mb-3 flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    } fade-in-up animate-pulse`}
                  >
                    <div
                      className={`relative px-6 py-2 rounded-3xl max-w-2xl shadow-lg transform transition-transform duration-300 ${
                        message.sender === "user"
                          ? "bg-info-new text-white rounded-br-sm"
                          : "bg-white border-2 border-indigo-100 rounded-bl-sm backdrop-blur-sm"
                      }`}
                    >
                      {message.sender === "ai" && (
                        <div className="flex gap-2 mb-1 justify-end">
                          <button
                            className="text-xs bg-opacity-80 px-2 py-1 text-gray-500 rounded flex items-center gap-1 hover:bg-gray-100"
                            data-tooltip="Copy this AI message"
                            onClick={() => copyMessageToClipboard(message)}
                          >
                            <i className="ri-file-copy-line text-lg"></i>{" "}
                            {copiedMessageId === message.id ? "Copied" : "Copy"}
                          </button>
                          <button
                            className="text-xs bg-opacity-80 px-2 py-1 text-gray-500 rounded flex items-center gap-1 hover:bg-gray-100"
                            data-tooltip="Download this AI message"
                            onClick={() => downloadSingleMessage(message)}
                          >
                            <i className="ri-download-line text-lg"></i>{" "}
                            Download
                          </button>
                        </div>
                      )}
                      <div
                        className={`leading-relaxed ${
                          message.sender === "user"
                            ? "text-white"
                            : "text-gray-800"
                        }`}
                      >
                        {message.sender === "ai"
                          ? formatMessageContent(message.content)
                          : message.content}
                      </div>
                    </div>
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-6 bg-white w-100 bottom-0 bg-opacity-95 border-t border-gray-200 backdrop-blur-md">
              <div className="flex items-center gap-4">
                <textarea
                  ref={textareaRef}
                  value={currentInput}
                  onChange={(e) => setCurrentInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask Anything..."
                  className="flex-1 py-2 px-3 bg-white border-2 border-info-200 rounded-lg focus:outline-none resize-none"
                />
                <button
                  onClick={handleSendMessage}
                  className="w-12 h-12 bg-info-new text-white rounded-full flex items-center justify-center text-xl transition-all duration-300 transform hover:shadow-lg"
                >
                  <i className="ri-send-plane-fill"></i>
                </button>
              </div>
            </div>
          </div>
          {/* Save Modal */}
          {isModalOpen && (
            <div className="fixed modal zoomIn chatbox-modal show inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100000]">
              <div className="modal-dialog modal-dialog-centered modal-md w-100 transform transition-all duration-300">
                <div className="modal-content border-0">
                  <div className="modal-header p-3 bg-success-subtle brn-bg">
                    <h5 className="modal-title">Save Conversation</h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setIsModalOpen(false)}
                    />
                  </div>
                  <form onSubmit={handleSubmit(onSaveSubmit)}>
                    <div className="modal-body my-4 px-3">
                      {/* Conversation Name */}
                      <div>
                        <label className="form-label">Conversation Name</label>
                        <input
                          type="text"
                          {...register("saveTitle")}
                          placeholder="Enter conversation name..."
                          className={`form-control ${
                            errors.saveTitle ? "is-invalid" : ""
                          }`}
                          maxLength={40}
                        />
                        {errors.saveTitle && (
                          <div className="invalid-feedback block mt-1">
                            {errors.saveTitle.message}
                          </div>
                        )}
                      </div>
                      {/* Folders */}
                      <div className="mt-3">
                        <label className="form-label">Select Folder</label>
                        <select
                          className="form-control"
                          {...register("selectedFolderId")}
                          onChange={(e) => {
                            setValue(
                              "selectedFolderId",
                              Number(e.target.value)
                            );
                          }}
                        >
                          {folders.map((folder) => (
                            <option key={folder.id} value={folder.id}>
                              {folder.name}
                            </option>
                          ))}
                          <option value={-1}>+ New Folder</option>
                        </select>
                        {Number(selectedFolderId) === -1 && (
                          <div className="mt-2">
                            <input
                              type="text"
                              {...register("newFolderInput")}
                              placeholder="Folder name"
                              className={`form-control ${
                                errors.newFolderInput ? "is-invalid" : ""
                              }`}
                              maxLength={28}
                            />
                            {errors.newFolderInput && (
                              <div className="invalid-feedback block mt-1">
                                {errors.newFolderInput.message}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                      {/* Visibility */}
                      <div className="mt-3 flex items-center gap-2">
                        <label className="form-label mb-0 mr-2 font-medium">
                          Visibility:
                        </label>
                        <button
                          type="button"
                          onClick={() =>
                            setVisibility(
                              visibility === "private" ? "public" : "private"
                            )
                          }
                          className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none ${
                            visibility === "private"
                              ? "bg-gray-300"
                              : "bg-green-500"
                          }`}
                          aria-pressed={visibility === "public"}
                          aria-label="Toggle visibility"
                        >
                          <span
                            className={`inline-block w-5 h-5 transform bg-white rounded-full shadow ring-0 transition-transform duration-300 ${
                              visibility === "private"
                                ? "translate-x-1"
                                : "translate-x-5"
                            }`}
                          />
                        </button>
                        <span
                          className={`font-semibold ${
                            visibility === "private"
                              ? "text-gray-600"
                              : "text-green-600"
                          }`}
                        >
                          {visibility === "private" ? "Private" : "Public"}
                        </span>
                      </div>
                    </div>
                    <div className="modal-footer m-0 bg-light">
                      <div className="hstack gap-2 justify-content-end mt-3">
                        <button
                          type="button"
                          className="btn btn-danger btn-danger-new btn-padding"
                          onClick={() => setIsModalOpen(false)}
                        >
                          <i className="ri-close-line align-bottom" /> No
                        </button>
                        <button
                          type="submit"
                          className="btn btn-primary btn-primary-new btn-padding"
                        >
                          <i className="ri-check-line me-1" /> Save
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
          {/* Notification */}
          {notification && (
            <div className="fixed top-6 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl shadow-lg z-50 transform transition-transform duration-300">
              {notification}
            </div>
          )}
          <style jsx>{`
            @keyframes fadeInUp {
              from {
                opacity: 0;
                transform: translateY(20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
            .dropdown-menu {
              z-index: 20000 !important;
              border-radius: 8px;
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
              padding: 4px 0;
              min-width: 160px;
              background-color: white;
              border: none;
            }
            .dropdown {
              position: relative;
              z-index: 1000;
            }
            .dropdown-toggle::after {
              display: none;
            }
          `}</style>
        </div>
      </div>
    </div>
  );
};

export default AIReports;
