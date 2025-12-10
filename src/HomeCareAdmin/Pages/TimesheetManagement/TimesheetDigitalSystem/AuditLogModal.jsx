import React from "react";

import { useSelector } from "react-redux";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Loader from "../../../../Utility/Loader/Loader";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";

export default function AuditLogModal() {
  const loading = useSelector(
    (state) => state.timesheet?.loading?.GetAuditLogData
  );

  const logData = useSelector((state) => state.timesheet?.audit_log_data);

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="log-modal"
      tabIndex={-1}
      aria-labelledby="createFolderModalLabel"
      aria-hidden="true"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title" id="#">
              Audit Log
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="log-modal-btn-close"
              aria-label="Close"
            />
          </div>

          <div className="modal-body p-3">
            <div className="table-responsive">
              <table className="table table-striped table-hover table-bordered">
                <thead className="table-light">
                  <tr>
                    <th>User Name</th>
                    <th>Message Log</th>
                    <th>Action</th>
                    <th>Date Time</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr className="relative h-[100px]">
                      <td colSpan={4}>
                        <Loader />
                      </td>
                    </tr>
                  ) : logData?.data?.length > 0 ? (
                    logData?.data?.map((item) => {
                      return (
                        <tr>
                          <td>{item.CreatedName}</td>
                          <td>{item.Message}</td>
                          <td>{item.ActionLabel}</td>
                          <td>
                            {DateFromISOString(item.CreatedAt)}{" "}
                            {TimeFromISOString(item.CreatedAt)}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <NoDataFound colSpan={4} />
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
