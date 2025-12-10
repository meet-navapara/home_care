import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  chatLanguage,
  chatTemplate,
  ChatViewByNumber,
  sendMessage,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import Loader from "../../../../Utility/Loader/Loader";
import Select from "react-select";
import { linkify } from "../../../../Utility/Linkify/Linkify";
import ImageModel from "./ImageModel";

const ChatContent = ({ selectedContact }) => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [showInput, setShowInput] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [attachments, setAttachments] = useState(null);
  const [number, setNumber] = useState("");
  const [language, setLanguage] = useState("en");
  const [isSecure, setIsSecure] = useState(false);
  const [translatedMessage, setTranslatedMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const languageDropdown = useSelector(
    (state) => state?.notification?.chat_Language
  );
  const chatViewByNumber = useSelector(
    (state) => state?.notification?.Chat_View_By_Number || []
  );
  const chatTemplateData = useSelector(
    (state) => state?.notification?.chat_Template || []
  );
  const errorMessage = useSelector((state) => state.apiStatus.error);

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading["sendMessage"]
  );

  const msgLoading = useSelector(
    (state) => state?.notification?.loading?.ChatViewByNumber
  );

  const formatPhoneNumber = (value) => {
    const cleaned = value?.replace(/\D/g, "");
    if (cleaned?.length <= 3) return cleaned;
    if (cleaned?.length <= 6)
      return `(${cleaned?.slice(0, 3)}) ${cleaned?.slice(3)}`;
    if (cleaned?.length <= 10)
      return `(${cleaned?.slice(0, 3)}) ${cleaned?.slice(
        3,
        6
      )}-${cleaned?.slice(6)}`;
    return `(${cleaned?.slice(0, 3)}) ${cleaned?.slice(3, 6)}-${cleaned?.slice(
      6,
      10
    )}`;
  };

  useEffect(() => {
    dispatch(chatLanguage());
  }, [dispatch]);

  const numberByChat = () => {
    if (selectedContact?.PhoneNumber) {
      const phoneNumber = selectedContact.PhoneNumber.replace(/\D/g, "");
      dispatch(ChatViewByNumber(phoneNumber));
    }
  };

  useEffect(() => {
    numberByChat();
  }, [selectedContact?.PhoneNumber, dispatch]);

  useEffect(() => {
    if (selectedContact?.PhoneNumber) {
      setNumber(selectedContact.PhoneNumber);
    }
  }, [selectedContact]);

  const translateText = async (text, targetLanguage) => {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLanguage}&dt=t&q=${text}`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      console.log(data[0]);
      return data[0];
    } catch (error) {
      console.error("Error translating:", error);
      return "";
    }
  };

  useEffect(() => {
    const handler = setTimeout(async () => {
      if (message.trim() === "") {
        setTranslatedMessage("");
        return;
      }

      const translatedArray = await translateText(message, language);
      let translatedText = "";
      for (let i = 0; i < translatedArray.length; i++) {
        translatedText += translatedArray[i][0];
      }
      setTranslatedMessage(translatedText);
    }, 500); // 500ms debounce

    return () => clearTimeout(handler);
  }, [message, language]);

  const MAX_WORDS = 500;
  const handleMessageChange = (e) => {
    const input = e.target.value;
    const wordCount = input.length;
    if (wordCount <= MAX_WORDS) {
      setMessage(input);
      if (selectedTemplateId) {
        setSelectedTemplateId("");
      }
    }
  };

  const resetFormState = () => {
    setMessage("");
    setSelectedFile(null);
    setAttachments(null);
    setIsSecure(false);
    setLanguage("en");
    setSelectedTemplateId("");
    setTranslatedMessage("");
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const formData = new FormData();
    formData.append("Message", message);
    formData.append("ToNumber", number);
    formData.append("Attachment", attachments || "");
    formData.append("SecureMessage", isSecure);
    formData.append("MessageTranslated", translatedMessage || message);

    dispatch(
      sendMessage({
        data: formData,
        buttonKey: "sendMessage",
      })
    )
      .unwrap()
      .then(() => {
        numberByChat();
        resetFormState();
      });
  };

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && ["image/jpeg", "image/png"].includes(file.type)) {
      setSelectedFile(file);
      setAttachments(file);
    } else {
      // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
      alert("Only JPG and PNG files are allowed.");
    }
    e.target.value = null;
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setAttachments(null);
  };

  const handleMenuOpen = async () => {
    if (chatTemplateData.length === 0) {
      setLoading(true);
      await dispatch(chatTemplate());
      setLoading(false);
    }
  };

  const formattedOptions = chatTemplateData.map((template) => ({
    value: template.Id,
    label: template.TemplatesName,
    message: template.TemplatesMessage,
  }));

  const selectedOption =
    formattedOptions.find((opt) => opt.value === selectedTemplateId) || null;

  const messagesEndRef = useRef(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => {
    scrollToBottom();
  }, [chatViewByNumber?.data]);

  const [selectedImage, setSelectedImage] = useState(null);

  const openImageModal = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="chat-content d-lg-flex h-100">
      {selectedContact ? (
        <div className="w-100 overflow-hidden position-relative">
          <div className="position-relative">
            <div className="position-relative z-9999" id="users-chat">
              <div className="p-3 user-chat-topbar">
                <div className="row align-items-center">
                  <div className="col-sm-4 col-8 ps-0">
                    <div className="d-flex align-items-center">
                      <div className="flex-shrink-0 d-block d-lg-none me-3">
                        <Link to="#" className="user-chat-remove fs-18 p-1">
                          <i className="ri-arrow-left-s-line align-bottom" />
                        </Link>
                      </div>
                      <div className="d-flex align-items-center">
                        <div className="flex-shrink-0 chatlist-user-img align-self-center me-2 ms-0">
                          <span className="chatLeftUserName bg-info-subtle">
                            {selectedContact?.Name?.substring(
                              0,
                              2
                            )?.toUpperCase() || "NA"}
                          </span>
                        </div>
                        <div className="flex-grow-1">
                          <h5 className="mb-0 ft-14">
                            {selectedContact?.Name}
                          </h5>
                          <p className="mb-0 ft-14 text-[11px]">
                            {formatPhoneNumber(selectedContact?.PhoneNumber)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="chat-conversation p-3 p-lg-4 simplebar-scrollable-y"
                id="chat-conversation"
                data-simplebar="init"
              >
                <div className="simplebar-wrapper m-[-24px]">
                  <div className="simplebar-height-auto-observer-wrapper">
                    <div className="simplebar-height-auto-observer" />
                  </div>
                  <div className="simplebar-mask">
                    <div className="simplebar-offset">
                      <div
                        className="simplebar-content-wrapper"
                        tabIndex="-1"
                        aria-label="scrollable content h-full overflow-x-hidden overflow-y-scroll"
                      >
                        <div className="simplebar-content p-6">
                          <div className="msg-body msg-body-notification">
                            {msgLoading ? (
                              <Loader />
                            ) : (
                              <ul>
                                {chatViewByNumber?.data?.map((msg) => {
                                  const isSentByMe = msg.position === "left";
                                  const formattedDate = new Date(
                                    msg.CreatedAt
                                  ).toLocaleString("en-US", {
                                    dateStyle: "medium",
                                    timeStyle: "short",
                                  });
                                  return (
                                    <li
                                      key={msg.Id}
                                      className={
                                        isSentByMe
                                          ? "sender flex-row-reverse justify-content-end "
                                          : "repaly flex-row align-items-start"
                                      }
                                    >
                                      <div className="">
                                        <div
                                          className={`position-relative ${
                                            isSentByMe ? "me-2" : "ms-2"
                                          }`}
                                        >
                                          <p className="mb-1 !rounded">
                                            {msg.MessageText}
                                          </p>
                                          {msg.Attachment && (
                                            <div className="mb-1 border rounded">
                                              <img
                                                src={msg.Attachment}
                                                alt="Attachment"
                                                className="img-fluid max-w-[200px] max-h-[200px] rounded"
                                                onClick={() =>
                                                  openImageModal(msg.Attachment)
                                                }
                                              />
                                            </div>
                                          )}
                                        </div>
                                        <span className="text-xs text-gray-500">
                                          {formattedDate}
                                        </span>
                                      </div>
                                      <span
                                        className={
                                          isSentByMe
                                            ? "senderName"
                                            : "replyName"
                                        }
                                      >
                                        {isSentByMe
                                          ? selectedContact?.Name?.substring(
                                              0,
                                              2
                                            )?.toUpperCase() || "NA"
                                          : "You"}
                                      </span>
                                    </li>
                                  );
                                })}
                              </ul>
                            )}
                            {!msgLoading &&
                              chatViewByNumber?.data?.length === 0 && (
                                <div className="text-center py-4 text-gray-500">
                                  No messages found
                                </div>
                              )}
                            <div ref={messagesEndRef} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="simplebar-placeholder w-[546px] h-[402px]" />
                </div>
                <div className="simplebar-track simplebar-horizontal invisible">
                  <div className="simplebar-scrollbar w-[0px] hidden" />
                </div>
                <div className="simplebar-track simplebar-vertical visible">
                  <div className="simplebar-scrollbar h-[216px] translate-x-0 translate-y-0 translate-z-0 block" />
                </div>
                <div className="simplebar-track simplebar-horizontal">
                  <div className="simplebar-scrollbar" />
                </div>
                <div className="simplebar-track simplebar-vertical">
                  <div className="simplebar-scrollbar" />
                </div>
              </div>
              <div
                className="alert alert-warning alert-dismissible copyclipboard-alert px-4 fade show "
                id="copyClipBoard"
                role="alert"
              >
                Message copied
              </div>
            </div>
            <div className="chat-input-section px-3 px-3">
              <form
                id="chatinput-form"
                onSubmit={handleSendMessage}
                encType="multipart/form-data"
                data-np-autofill-form-type="other"
                data-np-checked={1}
                data-np-watching={1}
              >
                <div className="row g-0 align-items-center">
                  <div className="col chat-input-send-text  ">
                    <div className="chat-input-feedback">
                      Please Enter a Message
                    </div>
                    <textarea
                      type="text"
                      className={`form-control fs-12 chat-input bg-light ${
                        errorMessage?.Type ? "is-invalid" : ""
                      }`}
                      id="chat-input"
                      placeholder="Type your message..."
                      autoComplete="off"
                      value={message}
                      rows={5}
                      data-np-intersection-state="visible"
                      onChange={handleMessageChange}
                    />
                    <p className="text-end fs-10 text-muted">
                      {message.length}/{MAX_WORDS} words
                    </p>
                    {selectedFile && (
                      <div className="d-flex justify-content-between align-items-center mt-2 p-2 bg-light border rounded shadow-sm">
                        <div className="d-flex align-items-center gap-2">
                          <i className="ri-image-line fs-5 text-secondary"></i>
                          <span className="text-dark fw-semibold">
                            {selectedFile.name}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn-close btn-sm"
                          onClick={handleRemoveImage}
                        />
                      </div>
                    )}
                    {errorMessage?.Message && (
                      <div className="invalid-feedback">
                        {errorMessage.Message}
                      </div>
                    )}
                  </div>
                  <div className="col-auto">
                    <button
                      className="btn btn-sm toggle-btn fs-20"
                      type="button"
                      id="showTemplate"
                      onClick={() => setShowInput((prev) => !prev)}
                    >
                      <i className="ri-more-2-fill"></i>
                    </button>
                  </div>
                  <div
                    className="col-auto chat-insert-icon cursor-pointer"
                    onClick={handleImageClick}
                    data-tooltip="Attachments"
                  >
                    <i className="ri-add-line" />
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept=".jpg,.jpeg,.png" // Allow only jpg and png
                      className="hidden"
                    />
                  </div>
                  <div className="col-auto">
                    <div className="chat-input-links ms-2">
                      <div className="links-list-item">
                        <button
                          type="submit"
                          className="btn chat-send waves-effect waves-light"
                          disabled={btnLoader || !message.trim()}
                        >
                          {btnLoader ? (
                            <span
                              className="spinner-border spinner-border-sm me-1"
                              role="status"
                              aria-hidden="true"
                            ></span>
                          ) : (
                            <i className="ri-arrow-right-fill align-bottom" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className={`row border bg-light py-2 align-items-center chat-template ${
                    !showInput ? "d-none" : ""
                  }`}
                >
                  <div className="col-10">
                    <div className>
                      <div className="row">
                        <div className="col-auto pe-0">
                          <div className="chat-input-links ms-[10px] me-2">
                            <div className="links-list-item form-select-new">
                              <select
                                className="form-select form-select-sm"
                                onChange={(e) => setLanguage(e.target.value)}
                                value={language}
                              >
                                {languageDropdown?.map((lang, i) => (
                                  <option key={i} value={lang.ShortName}>
                                    {lang.Name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                        <div className="col-6 pe-0">
                          <div className="links-list-item form-select-new">
                            <Select
                              placeholder="Select Template"
                              options={formattedOptions}
                              value={selectedOption}
                              onChange={(selected) => {
                                if (selected) {
                                  setSelectedTemplateId(selected.value);
                                  setMessage(selected.message);
                                } else {
                                  setSelectedTemplateId("");
                                  setMessage("");
                                }
                              }}
                              onMenuOpen={handleMenuOpen}
                              isLoading={loading}
                              classNamePrefix="react-select"
                              menuPortalTarget={document.body}
                              styles={{
                                menuPortal: (base) => ({
                                  ...base,
                                  zIndex: 9,
                                }),
                              }}
                              isSearchable
                              isClearable
                            />
                          </div>
                        </div>
                        <div className="col-auto">
                          <div className="form-check form-switch form-switch-lg">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              id="secure"
                              name="secure"
                              checked={isSecure}
                              onChange={(e) => setIsSecure(e.target.checked)}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="replyCard">
              <div className="card mb-0">
                <div className="card-body py-3">
                  <div className="replymessage-block mb-0 d-flex align-items-start">
                    <div className="flex-grow-1">
                      <h5 className="conversation-name" />
                      <p className="mb-0" />
                    </div>
                    <div className="flex-shrink-0">
                      <button
                        type="button"
                        id="close_toggle"
                        className="btn btn-sm btn-link mt-n2 me-n3 fs-18"
                      >
                        <i className="bx bx-x align-middle" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-full w-full flex flex-col items-center justify-center p-6 bg-gray-50 rounded-lg">
          <div className="max-w-md text-center">
            <div className="mx-auto w-[60px] h-[60px] flex items-center justify-center rounded-full bg-blue-100 text-blue-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-9 w-9"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800">
              No Contact Selected
            </h3>
            <p className="text-gray-500">
              Select a contact from the list to view messages or start a new
              conversation.
            </p>
          </div>
        </div>
      )}
      {selectedImage && (
        <ImageModel src={selectedImage} onClose={closeImageModal} />
      )}
    </div>
  );
};

export default ChatContent;
