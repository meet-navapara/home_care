import React, { useEffect } from "react";
import TicketComment from "./TicketComment";
import TicketDetail from "./TicketDetail";
import { useDispatch, useSelector } from "react-redux";
import { TicketsViewById } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import moment from "moment";
import Loader from "../../../../Utility/Loader/Loader";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";

// Commit check

const TicketView = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const locationCheck = location.pathname?.split("/")[3];

  const viewData = useSelector(
    (state) => state?.ticketing?.selectedData?.data?.ticketInfo
  );
  const ticketComments = useSelector(
    (state) => state?.ticketing?.selectedData?.data?.ticketComments
  );

  const viewLoading = useSelector(
    (state) => state?.ticketing?.loading?.TicketsViewById
  );

  const viewTicketById = (Id) => {
    dispatch(TicketsViewById(Id));
  };

  useEffect(() => {
    viewTicketById(id);
  }, [id]);

  return (
    <>
      <UseTitle formattedTitle="View Ticket | Tickets | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          {viewLoading ? (
            <>
              <Loader />
            </>
          ) : (
            <div className="container-fluid">
              <TicketDetail
                locationCheck={locationCheck}
                viewTicketById={viewTicketById}
              />
              <div className="row mt-2">
                <div className="col-xl-12">
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="card">
                        <div className="card-header bg-info-subtle p-2 px-3">
                          <div className="col-xl-3 mb-3">
                            <label className="fs-14 mb-0 fw-normal">
                              Ticket Code :
                            </label>
                            <span className="fs-16 fw-semibold ms-1">
                              #{viewData?.TicketCode}
                            </span>
                          </div>
                          <div className="row items-center">
                            <div className="col-xl-3">
                              <label className="fs-14 mb-0 fw-normal" htmlFor>
                                Type :
                              </label>
                              <span className="fs-16 fw-semibold ms-1 ">
                                {viewData?.TypeLabel}
                              </span>
                            </div>
                            {viewData?.Type == 1 && (
                              <>
                                <div className="col-xl-3">
                                  <label
                                    className="fs-14 mb-0 fw-normal"
                                    htmlFor
                                  >
                                    Patient Name :
                                  </label>
                                  <span className="fs-16 fw-semibold ms-1 ">
                                    {viewData?.PatientName}
                                  </span>
                                </div>
                                <div className="col-xl-3">
                                  <label
                                    className="fs-14 mb-0 fw-normal"
                                    htmlFor
                                  >
                                    Admission ID :
                                  </label>
                                  <span className="fs-16 fw-semibold ms-1 ">
                                    {viewData?.AdmissionID}
                                  </span>
                                </div>
                              </>
                            )}
                            {viewData?.Type == 2 && (
                              <>
                                <div className="col-xl-6">
                                  <label
                                    className="fs-14 mb-0 fw-normal"
                                    htmlFor
                                  >
                                    Contract Name :
                                  </label>
                                  <span className="fs-16 fw-semibold ms-1 ">
                                    {viewData?.ContractName}
                                  </span>
                                </div>
                              </>
                            )}
                            {viewData?.Type == 3 && (
                              <>
                                <div className="col-xl-3">
                                  <label
                                    className="fs-14 mb-0 fw-normal"
                                    htmlFor
                                  >
                                    Caregiver Name :
                                  </label>
                                  <span className="fs-16 fw-semibold ms-1 ">
                                    {viewData?.CaregiverName}
                                  </span>
                                </div>
                                <div className="col-xl-3">
                                  <label
                                    className="fs-14 mb-0 fw-normal"
                                    htmlFor
                                  >
                                    Caregiver Code :
                                  </label>
                                  <span className="fs-16 fw-semibold ms-1 ">
                                    {viewData?.CaregiverCode}
                                  </span>
                                </div>
                              </>
                            )}
                            <div className="col-xl-3 text-end">
                              <button
                                type="button"
                                onClick={() =>
                                  navigate(
                                    locationCheck == "my-tickets"
                                      ? `/admin/ticketing-system/my-tickets/edit-ticket/${id}`
                                      : `/admin/ticketing-system/tickets/edit-ticket/${id}`,
                                    {
                                      state: {
                                        previousPath:
                                          location.pathname +
                                          (location?.search || ""),
                                      },
                                    }
                                  )
                                }
                                className="btn btn-danger btn-danger-new btn-padding btn-xs"
                              >
                                <i className="ri-edit-box-fill me-2" />
                                Edit
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="card-body ticket-view-text p-3 pt-1">
                          <div className="row">
                            <div className="col-xl-3">
                              <ul className="list-style-1 mb-0">
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Category :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {" "}
                                    {viewData?.Category}
                                  </p>
                                </li>
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Sub-Category :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {" "}
                                    {viewData?.SubCategory}
                                  </p>
                                </li>
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Status :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {" "}
                                    {viewData?.StatusLabel}
                                  </p>
                                </li>
                              </ul>
                            </div>
                            <div className="col-xl-3">
                              <ul className="list-style-1 mb-0">
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Date Created :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {DateFromISOString(viewData?.CreatedAt)}
                                  </p>
                                </li>
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Created By :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {" "}
                                    {viewData?.CreateBy}
                                  </p>
                                </li>
                              </ul>
                            </div>
                            <div className="col-xl-3">
                              <ul className="list-style-1 mb-0">
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Last Modified :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {" "}
                                    {TimeFromISOString(viewData?.LastModified)}
                                  </p>
                                </li>
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Last Modified By :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {" "}
                                    {viewData?.LastModifiedBy}
                                  </p>
                                </li>
                              </ul>
                            </div>
                            <div className="col-xl-3">
                              <ul className="list-style-1 mb-0">
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Days Open :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {viewData?.DaysOpen}
                                  </p>
                                </li>
                                <li>
                                  <label className="form-label mb-0 custom-label fw-normal">
                                    Priority :
                                  </label>
                                  <p className="mb-0 fw-semibold">
                                    {" "}
                                    {viewData?.PriorityLabel}
                                  </p>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <p className="fs-14 p-0 my-[10px]">
                            <b>Latest Note: </b>
                            <div className="ms-2 border max-h-[100px] rounded-md p-[8px] overflow-y-auto overflow-x-auto inline-block align-top w-full">
                              {viewData?.Note}
                            </div>
                          </p>

                          <p className="fs-14 p-0">
                            <b>Description: </b>
                            <div
                              className="ms-2 border max-h-[100px] rounded-md p-[8px] overflow-y-auto overflow-x-auto inline-block align-top w-full"
                              dangerouslySetInnerHTML={{
                                __html: viewData?.Description,
                              }}
                            ></div>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <TicketComment
                viewTicketById={viewTicketById}
                ticketComments={ticketComments}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default TicketView;
