import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { SendComment } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { yupResolver } from "@hookform/resolvers/yup";

import DOMPurify from "dompurify";
import { TicketCommentSchema } from "../../../../FormsValidations/Validations";
import useDownloadAttachment from "../../../../Utility/DownloadAttachment/DownloadAttachments";

const TicketComment = ({ viewTicketById, ticketComments }) => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(TicketCommentSchema),
    defaultValues: {
      Comment: "",
      Attachments: [],
    },
  });
  const handleDownload = useDownloadAttachment();

  const { id } = useParams();
  const dispatch = useDispatch();
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.[`send-comments-${id}`]
  );
  const apiErrors = useSelector(
    (state) => state?.apiStatus?.error?.[`send-comments-${id}`] || {}
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  const onSubmitComment = async (formData) => {
    try {
      const commentFormData = new FormData();
      if (formData.Attachments && formData.Attachments.length > 0) {
        Array.from(formData.Attachments).forEach((file) => {
          commentFormData.append("Attachments", file);
        });
      }
      commentFormData.append("Comment", formData.Comment ?? "");

      await dispatch(
        SendComment({
          id,
          data: commentFormData,
          buttonKey: `send-comments-${id}`,
        })
      ).unwrap();

      reset();
      clearErrors();
      viewTicketById(id);
    } catch (error) {
      // Errors handled via apiErrors in useEffect
    }
  };

  const formatCreatedAt = (dateString) => {
    if (!dateString) return "N/A";
    const momentDate = moment(dateString);
    const timeAgo = momentDate.fromNow();
    const formattedDate = momentDate.format("MM/DD/YYYY");
    const formattedTime = momentDate.format("HH:mm A");
    return `${timeAgo} | ${formattedDate} | ${formattedTime}`;
  };

  const toggleDropdown = (Id) => {
    setOpenDropdown((prev) => (prev === Id ? null : Id));
  };

  return (
    <div className="row mt-2">
      <div className="col-xl-12">
        <div className="card">
          {console.log(ticketComments)}
          {ticketComments?.length > 0 ? (
            ticketComments.map((item) => (
              <div className="card-body py-3 commnt-p" key={item.Id}>
                <div className="row">
                  <div className="col-12">
                    <div className="detail-ticket-user bg-light p-3 rounded">
                      <div className="row align-items-center">
                        <div className="col-md-6">
                          <h4 className="mb-0">
                            <span className="text-theme-red">
                              {item.CreatedBy || "Unknown"}
                            </span>
                            <small className="ft-12 ms-2">
                              {formatCreatedAt(item.CreatedAt)}
                            </small>
                          </h4>
                        </div>
                        <div className="col-md-6 text-end position-relative">
                          {item?.Attachment?.length > 0 && (
                            <button
                              className="btn btn-active-new border border-info py-0 px-1 btn-xs me-1"
                              onClick={() => toggleDropdown(item.Id)}
                            >
                              <i className="ri-file-text-fill text-blue font-16" />
                              <span className="font-13 ps-1">Attachments</span>
                            </button>
                          )}
                          {openDropdown === item.Id && (
                            <div
                              className="dropdown-menu show position-absolute end-0 mt-2 z-10"
                              ref={dropdownRef}
                            >
                              {item.Attachment.length > 0 ? (
                                item.Attachment.map((attachment, index) => (
                                  <button
                                    className="dropdown-item"
                                    key={index}
                                    onClick={() =>
                                      handleDownload(attachment?.url)
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {attachment.originalName}
                                  </button>
                                ))
                              ) : (
                                <span className="dropdown-item text-danger">
                                  No Data Found
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                      <p
                        className="mt-2 mb-0"
                        dangerouslySetInnerHTML={{
                          __html: DOMPurify.sanitize(
                            item.Comment || "No comment"
                          ),
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="card-body py-3">
              <p className="text-muted">No comments available.</p>
            </div>
          )}
          <form onSubmit={handleSubmit(onSubmitComment)}>
            <div className="card-footer border-0 px-3 py-3 bg-light">
              <div className="row items-center">
                <div className="col-md-3">
                  <label htmlFor="Attachments" className="form-label mb-0">
                    Attachments
                  </label>
                  <input
                    className={`form-control  ${
                      errors.Attachments ? "is-invalid" : ""
                    }`}
                    type="file"
                    id="Attachments"
                    multiple
                    {...register("Attachments")}
                  />
                  {errors.Attachments && (
                    <div className="invalid-feedback">
                      {errors.Attachments.message}
                    </div>
                  )}
                </div>
                <div className="col-md-7">
                  <textarea
                    rows={3}
                    className={`form-control  ${
                      errors.Comment ? "is-invalid" : ""
                    }`}
                    placeholder="Enter your comment"
                    {...register("Comment")}
                  />
                  {errors.Comment && (
                    <div className="invalid-feedback">
                      {errors.Comment.message}
                    </div>
                  )}
                </div>
                <div className="col-md-2 text-center">
                  <button
                    type="submit"
                    className="btn btn-primary btn-primary-new btn-padding"
                    disabled={btnLoader}
                  >
                    {btnLoader ? (
                      <div className="flex items-center gap-2">
                        <div
                          className="spinner-border h-[15px] w-[15px] text-light"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                        Submit
                      </div>
                    ) : (
                      "Submit Comment"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TicketComment;
