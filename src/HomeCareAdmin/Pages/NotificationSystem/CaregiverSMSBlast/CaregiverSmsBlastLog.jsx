import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  BlastLogEmailViewById,
  BlastLogViewById,
  ComplianceSMSLog,
  LogPatientSMS,
  QueuesLog,
  TimesheetSMSLog,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import Pagination from "../../../../Utility/Pagination/Pagination";
import Loader from "../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import { useLocation, useNavigate } from "react-router-dom";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";

export default function CaregiverSmsBlastLog({ blastId, setBlastId }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [contactFilter, setContactFilter] = useState("");
  const [sentFilter, setSentFilter] = useState("");
  const isEmailBlast = location.pathname.includes(
    "/admin/notification-system/caregiver-email-blast"
  );
  const getBlastConfig = (pathname) => {
    if (pathname.includes("/caregiver-email-blast")) {
      return {
        thunk: BlastLogEmailViewById,
        dataSelector: (state) => state?.notification?.Blast_Log_Email_View_ById,
        loadingSelector: (state) =>
          state?.notification?.loading?.BlastLogEmailViewById,
        title: "Caregiver Email Blast Log",
        exportFilename: "CaregiverEmailBlastLog.csv",
      };
    } else if (pathname.includes("/patient-sms-blast")) {
      return {
        thunk: LogPatientSMS,
        dataSelector: (state) => state?.notification?.Blast_Log_View_By_Id,
        loadingSelector: (state) =>
          state?.notification?.loading?.BlastLogViewById,
        title: "Patient SMS Blast Log",
        exportFilename: "PatientSmsBlastLog.csv",
      };
    } else if (pathname.includes("/compliance-sms-blast")) {
      return {
        thunk: ComplianceSMSLog,
        dataSelector: (state) => state?.notification?.SMS_Blast_Log,
        loadingSelector: (state) => state?.notification?.loading?.SMSBlastLog,
        title: "Compliance SMS Blast Log",
        exportFilename: "ComplianceSmsBlastLog.csv",
      };
    } else if (pathname.includes("/timesheet-sms-blast")) {
      return {
        thunk: TimesheetSMSLog,
        dataSelector: (state) => state?.notification?.SMS_Blast_Log,
        loadingSelector: (state) => state?.notification?.loading?.SMSBlastLog,
        title: "Timesheet SMS Blast Log",
        exportFilename: "TimesheetSmsBlastLog.csv",
      };
    } else if (pathname.includes("/queues")) {
      return {
        thunk: QueuesLog,
        dataSelector: (state) => state?.notification?.SMS_Blast_Log,
        loadingSelector: (state) => state?.notification?.loading?.SMSBlastLog,
        title: "Queues Log",
        exportFilename: "QueuesSmsBlastLog.csv",
      };
    } else {
      return {
        thunk: BlastLogViewById,
        dataSelector: (state) => state?.notification?.Blast_Log_View_By_Id,
        loadingSelector: (state) =>
          state?.notification?.loading?.BlastLogViewById,
        title: "Caregiver SMS Blast Log",
        exportFilename: "CaregiverSmsBlastLog.csv",
      };
    }
  };

  const { thunk, dataSelector, loadingSelector, title, exportFilename } =
    getBlastConfig(location.pathname);

  const BlastLogData = useSelector(dataSelector);
  const isLoading = useSelector(loadingSelector);

  function stripPhoneNumberFormatting(value = "") {
    if (isEmailBlast) {
      return value;
    } else {
      return value.replace(/\D/g, "");
    }
  }

  const handleContactChange = (e) => {
    const input = e.target.value;
    if (isEmailBlast) {
      setContactFilter(input);
    } else {
      const digitsOnly = input.replace(/\D/g, "");
      const formatted = formatPhoneNumber(digitsOnly);
      setContactFilter(formatted);
    }
  };

  const searchBlastLogViewById = (data = {}) => {
    const rawContact = stripPhoneNumberFormatting(
      data?.contactFilter ?? contactFilter
    );
    const params = {
      Contact: rawContact,
      IsSent: data?.sentFilter ?? sentFilter,
    };
    if (blastId) {
      dispatch(
        thunk({
          id: blastId,
          params,
        })
      );
    }
  };

  useEffect(() => {
    if (blastId) {
      searchBlastLogViewById();
    }
  }, [blastId, thunk]);

  const handleReset = () => {
    setContactFilter("");
    setSentFilter("");
    searchBlastLogViewById({ contactFilter: "", sentFilter: "" });
  };

  const exportToCSV = (data = []) => {
    if (!Array.isArray(data) || data.length === 0) {
      // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
      alert("No data available to export.");
      return;
    }
    const contactHeader = isEmailBlast ? "Email" : "Mobile Number";
    const headers = [contactHeader, "Message", "Sent", "Sent At"];
    const csvRows = [
      headers.join(","),
      ...data.map((item) =>
        [
          formatPhoneNumber(item.Contact),
          `"${item.MessageText}"`,
          item.IsSent ? "Yes" : "No",
          item.SentAt
            ? DateFromISOString(item.SentAt) +
              " " +
              TimeFromISOString(item.SentAt)
            : "--",
        ].join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", exportFilename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
  };

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="caregiverSmsLog"
      tabIndex={-1}
      aria-labelledby="createFolderModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title" id="#">
              {title}
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="addFolderBtn-close"
              aria-label="Close"
              onClick={() => setBlastId(null)}
            />
          </div>
          <div className="modal-body p-3">
            <div className="row mb-3 align-items-center">
              <div className="col-4">
                <label className="form-label mb-0 text-dark fs-16 ">
                  {isEmailBlast ? "Search by email" : "Search by number"}
                </label>
                <input
                  type="text"
                  className="form-control form-control-sm w-100 w-100"
                  value={contactFilter}
                  onChange={handleContactChange}
                />
              </div>
              <div className="col-2">
                <label className="form-label mb-0 text-dark fs-16 ">Sent</label>
                <select
                  className="form-select form-select-sm w-100"
                  value={sentFilter}
                  onChange={(e) => setSentFilter(e.target.value)}
                >
                  <option value="">Select...</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </select>
              </div>
              <div className="col-6 flex gap-2 pt-25 justify-end">
                <button
                  className="btn btn-warning btn-warning-new ft-13 text-white btn-padding"
                  onClick={() =>
                    searchBlastLogViewById({ contactFilter, sentFilter })
                  }
                >
                  Filter
                </button>
                <button
                  className="btn btn-danger btn-danger-new ft-13 text-white btn-padding"
                  onClick={handleReset}
                >
                  Reset
                </button>
                <button
                  className="btn btn-primary btn-primary-new ft-13 text-white btn-padding"
                  onClick={() => exportToCSV(BlastLogData?.data || [])}
                  disabled={!BlastLogData?.data?.length > 0}
                >
                  <i className="ri-upload-2-line pe-2" />
                  Export
                </button>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 caregiver-smslog-height">
                <thead className="table-light">
                  <tr className="bg-green">
                    <th width="40%" className="fw-medium">
                      {isEmailBlast ? "Email" : "Mobile Number"}
                    </th>
                    <th width="50%" className="fw-medium">
                      Message
                    </th>
                    <th width="15%" className="fw-medium">
                      Sent
                    </th>
                    <th width="15%" className="fw-medium">
                      Sent At
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading ? (
                    <tr className="relative h-[100px]">
                      <Loader />
                    </tr>
                  ) : BlastLogData?.data?.length > 0 ? (
                    BlastLogData?.data?.map((log, index) => (
                      <tr key={index}>
                        <td width="40%">
                          {isEmailBlast
                            ? log.Contact
                            : formatPhoneNumber(log.Contact)}
                        </td>
                        <td width="50%">
                          <div className="max-h-[100px] overflow-y-auto [word-break:break-word]">
                            {log.MessageText}
                          </div>
                        </td>
                        <td width="15%">
                          <span
                            className={`badge text-dark ${
                              log.IsSent
                                ? "bg-success-subtle"
                                : "bg-danger-subtle"
                            } p-1`}
                          >
                            {log.IsSent ? "Yes" : "No"}
                          </span>
                        </td>
                        <td width="15%">
                          {log.SentAt ? (
                            <>
                              {" "}
                              {DateFromISOString(log.SentAt)}{" "}
                              {TimeFromISOString(log.SentAt)}
                            </>
                          ) : (
                            "--"
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <NoDataFound />
                  )}
                </tbody>
              </table>
            </div>
            <Pagination
              handlePageChange={handlePageChange}
              listingData={BlastLogData?.data}
              totalResults={BlastLogData?.total}
              totalPages={BlastLogData?.totalPages}
              currentPage={BlastLogData?.currentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
