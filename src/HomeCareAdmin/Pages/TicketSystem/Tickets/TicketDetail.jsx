import React from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import TicketSetReminderModel from "./TicketSetReminderModel";
import {
  AllAttachmentsById,
  GetAuditTrail,
  SendMailLog,
  SetReminderGetById,
  TicketsAssignUserId,
  ViewTicketAttachments,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useDispatch, useSelector } from "react-redux";
import TicketSendMailModel from "./TicketSendMailModel";
import TicketMarkedModel from "./TicketMarkedModel";
import TicketPrint from "./TicketPrint";
import AssignUserModel from "./AssignUserModel";
import TicketAuditTrailModel from "./TicketAuditTrailModel";
import useDownloadAttachment from "../../../../Utility/DownloadAttachment/DownloadAttachments";

const TicketDetail = ({ locationCheck, viewTicketById }) => {
  const location = useLocation();
  const navigate = useNavigate();
  let prevPath = location.state?.previousPath;

  const attachmentLoader = useSelector(
    (state) => state?.ticketing?.loading?.ViewTicketAttachments
  );
  console.log(attachmentLoader);

  const handleDownload = useDownloadAttachment();

  const viewData = useSelector((state) => state?.ticketing?.selectedData?.data);
  const attachments = useSelector((state) => state.ticketing.All_Attachments);
  const permissions = useSelector((state) => state?.auth?.user_permission);

  const { id } = useParams();
  const dispatch = useDispatch();

  const handleOpenSetReminderModal = () => {
    dispatch(SetReminderGetById(id));
  };
  const handleOpenAssignUserModel = () => {
    dispatch(TicketsAssignUserId(id));
  };

  const handleOpenAuditTrail = () => {
    dispatch(GetAuditTrail(id));
  };

  const handleOpenSendMail = () => {
    dispatch(SendMailLog(id)).then(() => {});
  };

  const filterMarkasCompleteModule = permissions
    ?.filter((item) => item.Slug == location.pathname?.split("/")[2])?.[0]
    ?.children?.find(
      (item) => item.SystemName == "ticketing.system.markiscomplete"
    );

  return (
    <>
      <div className="row mb-1 mt-3">
        <div className="col text-start">
          <Link
            className="ft-13 btn btn-danger btn-danger-new btn-padding me-1"
            to={
              prevPath
                ? prevPath
                : locationCheck === "my-tickets"
                ? "/admin/ticketing-system/my-tickets"
                : "/admin/ticketing-system/tickets"
            }
          >
            {" "}
            Back to Listing
          </Link>
        </div>
        <div className="col text-end mb-2">
          <div className="col-sm-auto  mt-3 mt-sm-0">
            <div className="d-flex justify-content-end gap-1">
              <div className="dropdown custom-dropdown mb-0 me-3">
                <button
                  type="button"
                  className="btn btn-xs px-2 py-1 flex items-center btn-primary btn-primary-new"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  onClick={() => dispatch(AllAttachmentsById(id))}
                  // disabled={attachmentLoader}
                >
                  {/* {attachmentLoader && (
                    <span className="spinner-border spinner-border-sm mr-1"></span>
                  )} */}
                  <i className="ri-attachment-2 m-r-5" /> Attachments
                  <i className="ri-arrow-down-s-line ms-3" />
                </button>

                <div className="dropdown-menu dropdown-menu-end">
                  {attachments && attachments.length > 0 ? (
                    attachments.map((item, index) => (
                      <div
                        key={index}
                        className="dropdown-item d-flex justify-content-between align-items-center"
                      >
                        <button
                          type="button"
                          onClick={() => handleDownload(item?.Attachment)}
                        >
                          {item.OriginalName}
                        </button>
                      </div>
                    ))
                  ) : (
                    <span className="dropdown-item text-muted">
                      No attachments
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={() =>
                  navigate(
                    locationCheck == "my-tickets"
                      ? `/admin/ticketing-system/my-tickets/edit-ticket/${id}`
                      : `/admin/ticketing-system/tickets/edit-ticket/${id}`,
                    {
                      state: {
                        previousPath:
                          location.pathname + (location?.search || ""),
                      },
                    }
                  )
                }
                type="button"
                className="btn btn-success  btn-success-new btn-sm"
                data-toggle="tooltip"
                data-tooltip="Edit"
              >
                <i className="ri-pencil-line label-icon align-middle" />
              </button>
              <TicketPrint dataView={viewData} id={id} />
              <button
                type="button"
                className="btn btn6 btn-sm"
                data-toggle="tooltip"
                data-tooltip="Audit Trail"
                data-bs-toggle="modal"
                data-bs-target="#auditTrailModal"
                onClick={handleOpenAuditTrail}
              >
                <i className=" ri-pages-line label-icon align-middle text-white" />
              </button>
              {viewData?.ticketInfo?.StatusLabel !== "Solved" && (
                <>
                  <button
                    type="button"
                    className="btn btn-primary btn-primary-new  btn-sm"
                    data-toggle="tooltip"
                    data-bs-toggle="modal"
                    data-bs-target="#mail-ticket-modal"
                    data-tooltip="Email"
                    onClick={handleOpenSendMail}
                  >
                    <i className=" ri-mail-line label-icon align-middle" />
                  </button>
                  <button
                    onClick={() => handleOpenAssignUserModel()}
                    type="button"
                    data-bs-toggle="modal"
                    data-bs-target="#assignUser"
                    className="btn btn-warning btn-sm"
                    data-tooltip="Assign user"
                  >
                    <i className="ri-survey-line label-icon align-middle" />
                  </button>
                  {filterMarkasCompleteModule && (
                    <button
                      data-toggle="tooltip"
                      data-tooltip="Mark Complete"
                      className="btn btn8 btn-dark btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#markComplete"
                    >
                      <i className=" ri-check-line label-icon align-middle" />
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn7 btn-sm "
                    data-bs-toggle="modal"
                    data-bs-target="#setReminder"
                    onClick={() => handleOpenSetReminderModal()}
                  >
                    <i className=" ri-chat-history-line label-icon align-middle text-white" />
                  </button>
                </>
              )}
              <Link
                to={
                  viewData?.ticketInfo?.PreTicketCode
                    ? locationCheck == "my-tickets"
                      ? `/admin/ticketing-system/my-tickets/view-ticket/${viewData.ticketInfo.PreTicketCode}`
                      : `/admin/ticketing-system/tickets/view-ticket/${viewData.ticketInfo.PreTicketCode}`
                    : "#"
                }
                className={` btn-padding btn-sm rounded btn-info btn-info-new ${
                  !viewData?.ticketInfo?.PreTicketCode
                    ? "pointer-events-none opacity-60"
                    : "pointer-events-auto opacity-100"
                } `}
              >
                <i className="text-white ri-arrow-left-line" />
              </Link>
              <Link
                to={
                  viewData?.ticketInfo?.NextTicketCode
                    ? locationCheck == "my-tickets"
                      ? `/admin/ticketing-system/my-tickets/view-ticket/${viewData.ticketInfo.NextTicketCode}`
                      : `/admin/ticketing-system/tickets/view-ticket/${viewData.ticketInfo.NextTicketCode}`
                    : "#"
                }
                className={`me-1 btn-padding btn-sm rounded btn-info btn-info-new ${
                  !viewData?.ticketInfo?.NextTicketCode
                    ? "pointer-events-none opacity-60"
                    : "pointer-events-auto opacity-100"
                }`}
              >
                <i className="text-white ri-arrow-right-line" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <TicketSetReminderModel
        id={id}
        handleOpenSetReminderModal={handleOpenSetReminderModal}
      />
      <TicketSendMailModel
        id={id}
        getSendMailData={() => dispatch(SendMailLog(id))}
      />
      <TicketMarkedModel id={id} viewTicketById={viewTicketById} />
      <AssignUserModel
        id={id}
        handleOpenAssignUserModel={handleOpenAssignUserModel}
      />
      <TicketAuditTrailModel id={id} />
    </>
  );
};

export default TicketDetail;
