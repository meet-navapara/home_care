import React, { useEffect, useState } from "react";
import Filter from "./Filter";
import TicketMetrics from "../TicketMetrics";
import { useLocation, useNavigate } from "react-router-dom";
import {
  GetAuditTrail,
  SendMailLog,
  SetReminderGetById,
  TicketingSystemMyTickets,
  TicketingSystemTickets,
  TicketsAssignUserId,
  TicketsMetricsData,
  TicketsViewById,
} from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useDispatch, useSelector } from "react-redux";
import Pagination from "../../../../Utility/Pagination/Pagination";
import Loader from "../../../../Utility/Loader/Loader";
import TicketMergeModel from "./TicketMergeModel";
import TicketMarkedModel from "./TicketMarkedModel";
import TicketSetReminderModel from "./TicketSetReminderModel";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import TicketSendMailModel from "./TicketSendMailModel";
import TicketPrint from "./TicketPrint";
import AssignUserModel from "./AssignUserModel";
import TicketAuditTrailModel from "./TicketAuditTrailModel";
import moment from "moment";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";

const Tickets = ({ locationCheck }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch(); 

  const tickets = useSelector((state) => state?.ticketing?.tickets);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const permissions = useSelector((state) => state?.auth?.user_permission);

  const MergeTicket = useSelector((state) => state?.ticketing?.merge_tickets);

  const [completeId, setCompleteId] = useState(null);
  const [ticketId, setTicketId] = useState(null);
  const [auditTicketId, setAuditTicketId] = useState(null);

  const filtersFromURL = {
    Search: searchParams.get("Search") || "",
    Type: searchParams.get("Type") || "",
    Category: searchParams.get("Category") || "",
    SubCategory: searchParams.get("SubCategory") || "",
    DaysOpen: searchParams.get("DaysOpen") || "",
    Status: searchParams.get("Status") || "",
    Priority: searchParams.get("Priority") || "",
    LastModifiedStartDate: searchParams.get("LastModifiedStartDate") || "",
    LastModifiedEndDate: searchParams.get("LastModifiedEndDate") || "",
    LastModifiedBy: searchParams.get("LastModifiedBy") || "",
    CreatedStartDate: searchParams.get("CreatedStartDate") || "",
    CreatedEndDate: searchParams.get("CreatedEndDate") || "",
    CreatedBy: searchParams.get("CreatedBy") || "",
    AssignUser: searchParams.get("AssignUser") || "",
    Page: searchParams.get("Page") || 1,
  };

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((value, key) => {
      paramsObject[key] = value;
    });
    getTickets(paramsObject);
  };

  const ticketLoading = useSelector(
    (state) => state?.ticketing?.loading?.TicketingSystemTickets
  );
  const viewData = useSelector((state) => state?.auth?.user_permission);
  const filterMarkasCompleteModule = viewData
    ?.filter((item) => item.Slug == location.pathname?.split("/")[2])?.[0]
    ?.children?.find(
      (item) => item.SystemName == "ticketing.system.markiscomplete"
    );

  const getTickets = (filters = {}) => {
    console.log(filters);
    if (locationCheck === "my-tickets") {
      const { AssignUser, ...rest } = filters;
      dispatch(TicketingSystemMyTickets(rest));
    } else {
      dispatch(TicketingSystemTickets(filters));
    }
  };

  useEffect(() => {
    getTickets(filtersFromURL);
  }, [location.search]);

  const getSendMailData = (id) => {
    dispatch(SendMailLog(id));
  };

  const ticketMetricsData = () => {
    const tabType = location.pathname?.split("/")[3];
    dispatch(TicketsMetricsData({ TabType: tabType }));
  };

  const handleOpenMarkCompleteModal = (id) => {
    setCompleteId(id);
  };

  const handleOpenSetReminderModal = (id) => {
    setTicketId(id);
    dispatch(SetReminderGetById(id));
  };

  const handleOpenAssignUserModel = (id) => {
    setTicketId(id);
    dispatch(TicketsAssignUserId(id));
  };

  const handleOpenSendMailModal = (id) => {
    setTicketId(id);
  };

  const viewTicketById = (id) => {
    dispatch(TicketsViewById(id));
  };
  const getAuditTrail = (id) => {
    dispatch(GetAuditTrail(id));
  };

  return (
    <>
      <UseTitle formattedTitle="Tickets | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid mb-4">
            <TicketMetrics permissions={permissions} />
            <Filter onFilter={getTickets} tickets={tickets} />

            <div className="mb-2 d-block justify-content-between align-items-center mb-1">
              <div className=" mt-sm-0 mt-3 align-items-center text-right">
                <button
                  className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding me-1"
                  data-bs-toggle="modal"
                  data-bs-target="#mergeTickets"
                >
                  Merge Ticket
                </button>
                <button
                  className="btn-xs btn btn-success btn-success-new btn-padding"
                  onClick={() =>
                    navigate(
                      `${
                        locationCheck == "my-tickets"
                          ? "/admin/ticketing-system/my-tickets/add-ticket"
                          : "/admin/ticketing-system/tickets/add-ticket"
                      }`,
                      {
                        state: {
                          previousPath:
                            location.pathname + (location?.search || ""),
                        },
                      }
                    )
                  }
                >
                  Add Ticket
                </button>
              </div>
            </div>
            <div className="row">
              {ticketLoading ? (
                <div className="col-xl-12 p-0 relative items-center justify-center h-[40vh]">
                  <Loader />
                </div>
              ) : (
                <div className="col-xl-12">
                  <div className="card mb-2 h-inherit">
                    <div className="card-body p-2">
                      <div className="table-responsive">
                        <table className="table table-tickets table-bordered table-responsive-sm table-sm mb-0 main-table">
                          <thead>
                            <tr className="bg-green">
                              <th>TicketId</th>
                              <th>Type</th>
                              <th>Priority</th>
                              <th>Category</th>
                              <th>Sub - Category</th>
                              <th>Last Modified</th>
                              <th>Last Modified By</th>
                              <th>Date Created</th>
                              <th>Days Open</th>
                              <th>Status</th>
                              <th>Created By</th>
                              <th className="w-160 text-center width-action-block">
                                Action
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {tickets?.data?.length > 0 ? (
                              tickets?.data?.map((ticket, index) => (
                                <React.Fragment key={index + 1}>
                                  <tr>
                                    <td>#{ticket?.TicketCode}</td>
                                    <td>{ticket?.TypeLabel}</td>
                                    <td>{ticket?.PriorityLabel}</td>
                                    <td>{ticket?.Category?.Category}</td>
                                    <td>{ticket?.SubCategory?.Category}</td>
                                    <td className="text-center">
                                      {DateFromISOString(ticket?.LastModified)}
                                      <br />
                                      {TimeFromISOString(ticket?.LastModified)}
                                    </td>
                                    <td>{ticket?.LastModifiedBy}</td>
                                    <td className="text-center">
                                      {DateFromISOString(ticket?.CreatedAt)}{" "}
                                      <br />{" "}
                                      {TimeFromISOString(ticket?.CreatedAt)}
                                    </td>
                                    <td>{ticket?.DaysOpen}</td>
                                    <td>{ticket?.StatusLabel}</td>
                                    <td>{ticket?.CreateBy}</td>
                                    <td
                                      className="sm-btn flex flex-wrap gap-1 justify-end text-end"
                                      rowSpan={2}
                                    >
                                      <button
                                        className="btn btn-info btn-info-new btn-sm "
                                        data-toggle="tooltip"
                                        data-tooltip="View"
                                        onClick={() =>
                                          navigate(
                                            locationCheck === "my-tickets"
                                              ? `/admin/ticketing-system/my-tickets/view-ticket/${ticket.Id}`
                                              : `/admin/ticketing-system/tickets/view-ticket/${ticket.Id}`,
                                            {
                                              state: {
                                                previousPath:
                                                  location.pathname +
                                                  (location?.search || ""),
                                              },
                                            }
                                          )
                                        }
                                      >
                                        <i className="ri-eye-line  label-icon align-middle" />
                                      </button>

                                      <button
                                        type="button"
                                        onClick={() =>
                                          navigate(
                                            locationCheck == "my-tickets"
                                              ? `/admin/ticketing-system/my-tickets/edit-ticket/${ticket.Id}`
                                              : `/admin/ticketing-system/tickets/edit-ticket/${ticket.Id}`,
                                            {
                                              state: {
                                                previousPath:
                                                  location.pathname +
                                                  (location?.search || ""),
                                              },
                                            }
                                          )
                                        }
                                        className="btn btn-success btn-success-new btn-sm"
                                        data-toggle="tooltip"
                                        data-tooltip="Edit"
                                      >
                                        <i className="ri-pencil-line label-icon align-middle" />
                                      </button>
                                      <TicketPrint id={ticket.Id} />
                                      <button
                                        type="button"
                                        className="btn btn6 btn-sm"
                                        data-toggle="tooltip"
                                        data-tooltip="Audit Trail"
                                        data-bs-toggle="modal"
                                        data-bs-target="#auditTrailModal"
                                        onClick={() => getAuditTrail(ticket.Id)}
                                      >
                                        <i className="ri-pages-line label-icon align-middle text-white" />
                                      </button>
                                      {ticket?.StatusLabel !== "Solved" && (
                                        <>
                                          <button
                                            type="button"
                                            className="btn btn-primary btn-primary-new  btn-sm"
                                            data-toggle="tooltip"
                                            data-tooltip="Email"
                                            data-bs-toggle="modal"
                                            data-bs-target="#mail-ticket-modal"
                                            onClick={() => {
                                              handleOpenSendMailModal(
                                                ticket.Id
                                              );
                                              getSendMailData(ticket.Id);
                                            }}
                                          >
                                            <i className="ri-mail-line label-icon align-middle" />
                                          </button>
                                          <button
                                            onClick={() =>
                                              handleOpenAssignUserModel(
                                                ticket.Id
                                              )
                                            }
                                            type="button"
                                            className="btn btn-warning btn-sm "
                                            data-bs-toggle="modal"
                                            data-bs-target="#assignUser"
                                            data-tooltip="Assign user"
                                          >
                                            <i className="ri-survey-line label-icon align-middle" />
                                          </button>
                                          <button
                                            className="btn btn7 btn-sm "
                                            data-bs-toggle="modal"
                                            data-bs-target="#setReminder"
                                            data-toggle="tooltip"
                                            data-tooltip="Set Reminder"
                                            onClick={() =>
                                              handleOpenSetReminderModal(
                                                ticket.Id
                                              )
                                            }
                                          >
                                            <i className="ri-chat-history-line label-icon align-middle text-white" />
                                          </button>
                                          {filterMarkasCompleteModule && (
                                            <button
                                              className="btn btn8 btn-dark btn-sm"
                                              data-bs-toggle="modal"
                                              data-bs-target="#markComplete"
                                              data-toggle="tooltip"
                                              data-tooltip="Mark Complete"
                                              onClick={(e) => {
                                                e.preventDefault();
                                                handleOpenMarkCompleteModal(
                                                  ticket.Id
                                                );
                                              }}
                                            >
                                              <i className="ri-check-line label-icon align-middle" />
                                            </button>
                                          )}
                                        </>
                                      )}
                                    </td>
                                  </tr>
                                  <tr>
                                    <td
                                      colSpan={3}
                                      className="[word-break:break-word]"
                                    >
                                      <b>Subject:</b>
                                      <div className="max-h-[100px] overflow-y-auto mt-1">
                                        {ticket?.Subject}
                                      </div>
                                    </td>
                                    <td
                                      colSpan={4}
                                      className="[word-break:break-word]"
                                    >
                                      <b>Description:</b>
                                      <div
                                        className="max-h-[100px] overflow-y-auto mt-1"
                                        dangerouslySetInnerHTML={{
                                          __html: ticket?.Description,
                                        }}
                                      ></div>
                                    </td>

                                    <td
                                      colSpan={4}
                                      className="[word-break:break-word]"
                                    >
                                      <b>Latest Note:</b>
                                      <div className="max-h-[100px] overflow-y-auto mt-1">
                                        {ticket?.Note}
                                      </div>
                                    </td>
                                  </tr>
                                </React.Fragment>
                              ))
                            ) : (
                              <NoDataFound colSpan={12} />
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Pagination
              handlePageChange={handlePageChange}
              listingData={tickets?.data}
              totalResults={tickets?.total}
              totalPages={tickets?.totalPages}
              currentPage={tickets?.currentPage}
            />
          </div>
        </div>
      </div>
      <TicketMergeModel
        MergeTicket={MergeTicket}
        ticketMetricsData={ticketMetricsData}
        getTickets={getTickets}
        filtersFromURL={filtersFromURL}
      />
      <TicketMarkedModel
        id={completeId}
        getTickets={getTickets}
        filtersFromURL={filtersFromURL}
      />
      <TicketSetReminderModel
        id={ticketId}
        handleOpenSetReminderModal={handleOpenSetReminderModal}
      />
      <TicketSendMailModel id={ticketId} getSendMailData={getSendMailData} />
      <AssignUserModel
        id={ticketId}
        handleOpenAssignUserModel={handleOpenAssignUserModel}
      />
      <TicketAuditTrailModel ticketId={auditTicketId} />
    </>
  );
};

export default Tickets;
