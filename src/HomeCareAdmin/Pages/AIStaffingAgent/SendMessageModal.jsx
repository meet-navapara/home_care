import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { CaregiversMessageSend } from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";

const sendMessageSchema = yup.object().shape({
  message: yup.string().required("Message is required"),
});

export default function SendMessageModal({
  filterData,
  selectedCaregiverId,
  setSelectedCaregiverId,
  parentModalId,
  modalId,
  getOpenVisitIDs,
  handleSelectAll,
  setShowSendMsgModal,
  showSendMsgModal,
  searchParams,
}) {
  const dispatch = useDispatch();
  const [secureMessage, setSecureMessage] = useState(false);
  const [includeLink, setIncludeLink] = useState(false);
  const { loading } = useSelector((state) => state.apiStatus);
  const sendMessageLoading = loading?.caregiversSendMessage;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(sendMessageSchema),
    defaultValues: { message: "" },
  });

  const handleSendMessage = async (data) => {
    const openVisitIDs = getOpenVisitIDs ? getOpenVisitIDs() : [];
    try {
      const payload = {
        ...(searchParams ? searchParams : ""),
        CaregiverId: selectedCaregiverId,
        Message: data.message,
        ...(!parentModalId && {
          SecureMessage: secureMessage,
          IncludeLink: includeLink,
        }),
        ...(parentModalId && {
          ...(parentModalId === "FillMasterWeek"
            ? ""
            : { VisitId: openVisitIDs }),
          FillType: parentModalId === "FillMasterWeek" ? 2 : 1,
          PatientId: Number(filterData?.Patient?.value),
          PatientZip: filterData?.Patient?.zip,
        }),
        Type: "text",
      };
      const response = await dispatch(
        CaregiversMessageSend({
          data: payload,
          buttonKey: "caregiversSendMessage",
        })
      ).unwrap();
      if (response) {
        if (setShowSendMsgModal) {
          setShowSendMsgModal(false);
        } else {
          document.getElementById(`sendMessageClose-${modalId}`)?.click();
        }
        // handleSelectAll();
        reset({ message: "" });
        setSecureMessage(false);
        setIncludeLink(false);
        setSelectedCaregiverId(null);
      }
    } catch (error) {
      console.error("Send message failed:", error);
    }
  };

  // useEffect(() => {
  //   if (showSendMsgModal) {
  //     document.body.classList.add("modal-open");
  //   } else {
  //     document.body.classList.remove("modal-open");
  //   }
  // }, [showSendMsgModal]);

  return (
    <>
      <div
        className={`modal ${
          showSendMsgModal && "show d-block z-[11111111] "
        }  fade zoomIn`}
        id={modalId}
        tabIndex={-1}
        aria-labelledby="sendMessage"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered w-600">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-light">
              <h5 className="modal-title text-white">Send Message</h5>
              <button
                type="button"
                className="btn-close"
                {...(!showSendMsgModal && {
                  ...(parentModalId
                    ? { "data-bs-toggle": "modal" }
                    : { "data-bs-dismiss": "modal" }),
                })}
                {...(parentModalId && { href: `#${parentModalId}` })}
                id={`sendMessageClose-${modalId}`}
                aria-label="Close"
                onClick={() => {
                  reset();
                  setIncludeLink(false), setSecureMessage(false);
                  setSelectedCaregiverId(null);
                  if (setShowSendMsgModal) {
                    setShowSendMsgModal(false);
                  }
                }}
              />
            </div>
            <form onSubmit={handleSubmit(handleSendMessage)}>
              <div className="modal-body caregiverChatContet pb2">
                <div className="col-12">
                  <textarea
                    rows={7}
                    className={`form-control p-2 ${
                      errors.message ? "is-invalid" : ""
                    }`}
                    placeholder="Type Message"
                    {...register("message")}
                  />
                  {errors.message && (
                    <div className="invalid-feedback">
                      {errors.message.message}
                    </div>
                  )}
                </div>
              </div>
              <div className="modal-footer d-block bg-light pt-2 pb-2">
                <div className="row w-100">
                  {!parentModalId && (
                    <div className="col-auto ps-0">
                      <div className="text-start flex gap-3">
                        <div className="flex gap-2 items-center">
                          <label className="form-label mb-0 d-block">
                            Secure Message?
                          </label>
                          <div
                            className="btn-group btn-group-sm"
                            role="group"
                            aria-label="Basic radio toggle button group"
                          >
                            <input
                              type="radio"
                              className="btn-check mb-0"
                              name="chatSecureMessage1"
                              id="chatSecureMessageYes1"
                              checked={secureMessage === true}
                              onChange={() => setSecureMessage(true)}
                            />
                            <label
                              className="btn btn-outline-primary mb-0"
                              htmlFor="chatSecureMessageYes1"
                            >
                              Yes
                            </label>
                            <input
                              type="radio"
                              className="btn-check mb-0"
                              name="chatSecureMessage1"
                              id="chatSecureMessageNo1"
                              checked={secureMessage === false}
                              onChange={() => setSecureMessage(false)}
                            />
                            <label
                              className="btn btn-outline-primary mb-0"
                              htmlFor="chatSecureMessageNo1"
                            >
                              No
                            </label>
                          </div>
                        </div>
                        <div className="flex gap-2 items-center">
                          <input
                            type="checkbox"
                            className="form-check-input m-0"
                            id="sendMessageIncludeLink"
                            checked={includeLink}
                            onChange={(e) => setIncludeLink(e.target.checked)}
                          />
                          <label
                            htmlFor="sendMessageIncludeLink"
                            className="form-label mb-0"
                          >
                            Include Link
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="col text-end">
                    <button
                      type="submit"
                      className="btn btn-primary btn-sm fs-13 px-3"
                      disabled={sendMessageLoading}
                    >
                      {sendMessageLoading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          />
                          Sending...
                        </>
                      ) : (
                        <>
                          <i className="ri-send-plane-line me-2 align-middle" />
                          Send
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm fs-13 px-3 ms-1"
                      {...(!showSendMsgModal && {
                        ...(parentModalId
                          ? { "data-bs-toggle": "modal" }
                          : { "data-bs-dismiss": "modal" }),
                      })}
                      {...(parentModalId && { href: `#${parentModalId}` })}
                      onClick={() => {
                        reset();
                        setIncludeLink(false), setSecureMessage(false);
                        setSelectedCaregiverId(null);
                        if (setShowSendMsgModal) {
                          setShowSendMsgModal(false);
                        }
                      }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {showSendMsgModal && (
        <div className="modal-backdrop z-[1111111] fade show" />
      )}
    </>
  );
}
