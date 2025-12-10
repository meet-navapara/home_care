/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { useForm, Controller } from "react-hook-form"; // Import react-hook-form
import caregiver from "../../../../../assets/images/cargiver-chat.png";
import { useDispatch, useSelector } from "react-redux";
import { TimeSheetMgmtChatSend } from "../../../../../Redux/Thunks/Admin/TimesheetThunks";
import { TimeFromISOString } from "../../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import Loader from "../../../../../Utility/Loader/Loader";

export default function TimesheetChat({
  sendChatNumber,
  sendChatData,
  fetchMessages,
}) {
  const dispatch = useDispatch();
  const [messages, setMessages] = useState([]); // Store chat messages dynamically
  const messagesEndRef = useRef(null); // Scroll target ref
  const chatData = useSelector((state) => state?.timesheet?.selectedChat);
  const chatLoading = useSelector(
    (state) => state?.timesheet?.loading?.TimeSheetMgmtChatView
  );
  const ChatTemplate = useSelector((state) =>
    state?.timesheet?.chat_templates?.data?.filter((t) => t.StatusFlag == true)
  );
  const sendBtnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.["chat-send"]
  );
  const apiErrors = useSelector((state) => state?.apiStatus?.error);

  // Initialize react-hook-form
  const {
    control,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      Message: "",
      secureMessage: false,
    },
  });

  useEffect(() => {
    if (chatData) {
      setMessages(chatData?.data || []);
    }
  }, [chatData]);

  // Auto-scroll function
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Scroll to bottom whenever messages update
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle form submission
  const onSubmit = async (formData) => {
    if (!formData.Message.trim()) return; // Prevent empty messages

    scrollToBottom();

    const data = {
      ToNumber: sendChatNumber,
      Message: formData.Message,
      SecureMessage: formData.secureMessage,
    };

    await dispatch(TimeSheetMgmtChatSend({ data, buttonKey: "chat-send" }))
      .unwrap()
      .then(() => {
        fetchMessages(sendChatNumber); // Refresh messages
        reset({ Message: "", secureMessage: false }); // Reset form
      });
  };

  useEffect(() => {
    if (apiErrors) {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors]);

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="createFolderModal"
      tabIndex={-1}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title">Chat</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
              onClick={() => {
                setMessages([]);
              }}
            />
          </div>
          <div className="modal-body">
            <section>
              <div className="chat-area inherit">
                <div className="chatbox border-0">
                  <div className="pb-0">
                    <div className="modal-content">
                      <div className="msg-head py-2">
                        <div className="row">
                          <div className="col-8">
                            <div className="d-flex align-items-center">
                              <div className="flex-shrink-0">
                                <img
                                  className="img-fluid cargiver-img"
                                  src={caregiver}
                                  alt="user img"
                                />
                              </div>
                              <div className="flex-grow-1 ms-3">
                                <h3>{sendChatData?.CaregiverName}</h3>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Chat Messages */}
                      <div className="modal-body">
                        <div className="msg-body px-3 overflow-y-auto h-[350px]">
                          <ul>
                            {chatLoading ? (
                              <Loader />
                            ) : (
                              messages.map((msg, index) => {
                                const messagePosition =
                                  msg.position === "left" ? "sender" : "repaly";
                                const messageTime = TimeFromISOString(
                                  msg.CreatedAt
                                );
                                return (
                                  <li key={index} className={messagePosition}>
                                    <p className="text-start">
                                      {msg.MessageText}
                                    </p>
                                    <span className="time">{messageTime}</span>
                                  </li>
                                );
                              })
                            )}
                            <div ref={messagesEndRef} />
                          </ul>
                        </div>
                      </div>

                      {/* Send Message Box */}
                      <div className="send-box">
                        <form onSubmit={handleSubmit(onSubmit)}>
                          <div className="row items-end w-100 mx-auto">
                            {/* Message + Template */}
                            <div className="col-7 pe-0 w-[63%]">
                              {/* Header Row: Label + Template Selector */}
                              <div className="d-flex justify-content-between align-items-center mb-1">
                                <label className="form-label mb-0">
                                  Type your message
                                </label>

                                {/* Replace this with icon button dropdown if needed */}
                                <div className="form-select-new">
                                  <select
                                    className="form-select form-select-sm !text-[12px]"
                                    onChange={(e) => {
                                      const selectedId = e.target.value;
                                      const selectedTemplate =
                                        ChatTemplate?.find(
                                          (t) => t.Id.toString() === selectedId
                                        );
                                      if (selectedTemplate) {
                                        // Set template content into the textarea
                                        setValue(
                                          "Message",
                                          selectedTemplate.TemplateContent || ""
                                        );
                                      } else {
                                        // Clear textarea if no template selected
                                        setValue("Message", "");
                                      }
                                    }}
                                  >
                                    <option value="">Select Template</option>
                                    {ChatTemplate?.map((item) => (
                                      <option key={item.Id} value={item.Id}>
                                        {item.TemplateTitle}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </div>

                              {/* Textarea */}
                              <Controller
                                name="Message"
                                control={control}
                                rules={{ required: "Message is required" }}
                                render={({ field }) => (
                                  <textarea
                                    rows={3}
                                    className={`form-control p-2 w-100 ${
                                      errors.Message
                                        ? "is-invalid !border-red-500"
                                        : ""
                                    }`}
                                    placeholder="Message"
                                    {...field}
                                  />
                                )}
                              />
                              {errors.Message && (
                                <div className="invalid-feedback block">
                                  {errors.Message.message}
                                </div>
                              )}
                            </div>

                            {/* Secure Message */}
                            <div className="col pe-0  d-flex align-items-center justify-content-between">
                              <div className="bg-white max-w-[150px] border text-center pt-2 pb-2 rounded">
                                <label className="form-label mb-1">
                                  Secure Message?
                                </label>
                                <div
                                  className="btn-group btn-group-sm"
                                  role="group"
                                >
                                  <Controller
                                    name="secureMessage"
                                    control={control}
                                    render={({ field }) => (
                                      <>
                                        <input
                                          type="radio"
                                          className="btn-check"
                                          name="chatSecureMessage"
                                          id="chatSecureMessageYes"
                                          checked={field.value}
                                          onChange={() => field.onChange(true)}
                                        />
                                        <label
                                          className="btn btn-outline-primary"
                                          htmlFor="chatSecureMessageYes"
                                        >
                                          Yes
                                        </label>
                                        <input
                                          type="radio"
                                          className="btn-check"
                                          name="chatSecureMessage"
                                          id="chatSecureMessageNo"
                                          checked={!field.value}
                                          onChange={() => field.onChange(false)}
                                        />
                                        <label
                                          className="btn btn-outline-primary"
                                          htmlFor="chatSecureMessageNo"
                                        >
                                          No
                                        </label>
                                      </>
                                    )}
                                  />
                                </div>
                              </div>
                              <div>

                              <button
                                type="submit"
                                className="btn btn-success btn-sm flex items-center justify-center gap-1"
                                disabled={sendBtnLoader}
                              >
                                {sendBtnLoader ? (
                                  <>
                                    <div
                                      className="spinner-border spinner-border-sm text-light"
                                      role="status"
                                    >
                                      <span className="visually-hidden"></span>
                                    </div>
                                    <span>Sending...</span>
                                  </>
                                ) : (
                                  <>
                                    <i
                                      className="ri-send-plane-line"
                                      aria-hidden="true"
                                    />
                                    <span>Send</span>
                                  </>
                                )}
                              </button>
                              </div>
                            </div>

                        
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
