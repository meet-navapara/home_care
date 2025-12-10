/* eslint-disable react/prop-types */
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { sendMailTickets } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Loader from "../../../../Utility/Loader/Loader";
import moment from "moment";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useLocation, useNavigate } from "react-router-dom";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import DescriptionCell from "../../../../Utility/DescriptionCell/DescriptionCell";
import { TicketSendMailSchema } from "../../../../FormsValidations/Validations";

export default function TicketSendMailModel({ id, getSendMailData }) {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const ticketLoading = useSelector(
    (state) => state?.apiStatus?.loading?.sendMail
  );
  const MailListingLoader = useSelector(
    (state) => state?.ticketing?.loading?.SendMailLog
  );
  const Send_Mail_Log = useSelector((state) => state?.ticketing?.Send_Mail_Log);
  const ticketError = useSelector((state) => state?.apiStatus?.error);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm({
    resolver: yupResolver(TicketSendMailSchema),
    defaultValues: {
      To: "",
      Subject: "",
      Description: "",
    },
  });

  useEffect(() => {
    if (ticketError) {
      Object.keys(ticketError).forEach((key) => {
        setError(key, { type: "server", message: ticketError[key] });
      });
    }
  }, [ticketError]);

  // Use effect if you want to reset errors on close, etc.
  // useEffect(() => {
  //   dispatch(clearError());
  //   clearErrors();
  // }, []);

  const onSubmit = async (data) => {
    const payload = {
      To: data.To,
      Subject: data.Subject,
      Description: data.Description,
    };

    dispatch(sendMailTickets({ id: id, data: payload, buttonKey: "sendMail" }))
      .unwrap()
      .then(() => {
        getSendMailData(id);
        reset();
        dispatch(clearError());
      })
      .catch((error) => {
        // Optionally handle server validation
        if (typeof error === "object") {
          Object.keys(error).forEach((key) => {
            setError(key, { type: "server", message: error[key] });
          });
        }
      });
  };

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
  };

  const onClose = () => {
    dispatch(clearError());
    clearErrors();
    reset();
  };

  return (
    <div
      className="modal fade zoomIn"
      id="mail-ticket-modal"
      tabIndex="-1"
      aria-labelledby="mail-modal-Label"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0">
          <div className="modal-header p-2 px-3 bg-success-subtle brn-bg">
            <h4 className="modal-title" id="mail-modal-Label">
              Send Email
            </h4>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="addFolderBtn-close"
              onClick={onClose}
              aria-label="Close"
            ></button>
          </div>
          <form
            autoComplete="off"
            className="needs-validation createfolder-form"
            id="createfolder-form"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="modal-body pb-0">
              <div className="row">
                <div className=" col-lg-12">
                  <div className="mb-2">
                    <label className="form-label mb-0">To</label>
                    <input
                      type="text"
                      className={`form-control form-control-sm ${
                        errors.To ? "is-invalid" : ""
                      }`}
                      {...register("To")}
                    />
                    {errors.To && (
                      <div className="invalid-feedback">
                        {errors.To.message}
                      </div>
                    )}
                  </div>
                </div>
                <div className=" col-lg-12">
                  <div className="mb-2">
                    <label className="form-label mb-0">Subject</label>
                    <input
                      type="text"
                      className={`form-control form-control-sm ${
                        errors.Subject ? "is-invalid" : ""
                      }`}
                      {...register("Subject")}
                    />
                    {errors.Subject && (
                      <div className="invalid-feedback">
                        {errors.Subject.message}
                      </div>
                    )}
                  </div>
                </div>
                <div className=" col-lg-12">
                  <div className="mb-0">
                    <label className="form-label mb-0">Description</label>
                    <textarea
                      className={`form-control form-control-sm ${
                        errors.Description ? "is-invalid" : ""
                      }`}
                      {...register("Description")}
                      rows="3"
                    ></textarea>
                    {errors.Description && (
                      <div className="invalid-feedback">
                        {errors.Description.message}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer pt-2 pb-2">
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                  onClick={onClose}
                >
                  <i className="ri-close-line align-bottom"></i>
                  Close
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  disabled={ticketLoading}
                >
                  {ticketLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-1"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Send
                    </>
                  ) : (
                    <>Send</>
                  )}
                </button>
              </div>
            </div>
            <div className="col-xl-12 p-3 bg-[#fafafa] border-t">
              <div className="card mb-0 h-inherit">
                <div className="card-body p-2">
                  <div className="table-responsive max-h-[350px] overflow-y-auto">
                    <table className="table table-bordered table-sm mb-0 main-table">
                      <thead className="bg-light">
                        <tr className="bg-green">
                          <th width="20%" className="px-1 py-1 border">
                            To
                          </th>
                          <th width="20%" className="px-1 py-1 border">
                            Subject
                          </th>
                          <th width="50%" className="px-1 py-1 border">
                            Description
                          </th>
                          <th width="10%" className="px-1 py-1 border">
                            Created At
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {MailListingLoader ? (
                          <tr>
                            <td colSpan="4" className="text-center p-2">
                              <Loader />
                            </td>
                          </tr>
                        ) : Send_Mail_Log?.data?.length > 0 ? (
                          Send_Mail_Log?.data?.map((item, index) => (
                            <tr key={index}>
                              <td className="px-1 py-1 border">{item.To}</td>
                              <td className="px-1 py-1 border [word-break:break-word]">
                                {item.Subject}
                              </td>
                              {/* ReviewNotes:- P2 -Add View More button for description */}
                              <td className="px-1 py-1 border [word-break:break-word]">
                                <DescriptionCell text={item.Description} />
                              </td>
                              <td className="text-center">
                                {DateFromISOString(item.CreatedAt)} <br />{" "}
                                {TimeFromISOString(item.CreatedAt)}
                              </td>
                            </tr>
                          ))
                        ) : (
                          <NoDataFound colSpan={4} />
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <Pagination
                handlePageChange={handlePageChange}
                listingData={Send_Mail_Log?.data}
                totalResults={Send_Mail_Log?.total}
                totalPages={Send_Mail_Log?.totalPages}
                currentPage={Send_Mail_Log?.currentPage}
              />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
