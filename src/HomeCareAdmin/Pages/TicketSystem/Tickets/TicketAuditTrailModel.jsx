import React, { useEffect, useState } from "react";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { GetAuditTrail } from "../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Loader from "../../../../Utility/Loader/Loader";

export default function TicketAuditTrailModel({ ticketId }) {
  const dispatch = useDispatch();

  const auditData = useSelector((state) => state?.ticketing?.auditTrail);
  const loading = useSelector(
    (state) => state?.ticketing?.loading?.GetAuditTrail
  );

  useEffect(() => {
    if (ticketId) {
      dispatch(GetAuditTrail(ticketId));
    }
  }, [ticketId]);

  const handlePageChange = (newPage) => {
    const updatedParams = new URLSearchParams(location.search);
    updatedParams.set("Page", newPage);
    navigate(`?${updatedParams.toString()}`);
    const paramsObject = {};
    updatedParams.forEach((value, key) => {
      paramsObject[key] = value;
    });
  };

  return (
    <div
      className="modal fade"
      id="auditTrailModal"
      tabIndex="-1"
      aria-labelledby="auditTrailModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0">
          <div className="modal-header p-2 px-3 bg-success-subtle brn-bg">
            <h4 className="modal-title" id="mail-modal-Label">
              Audit Trail
            </h4>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="addFolderBtn-close"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body overflow-y-auto max-h-[500px] px-3 py-2">
            <div className="table-responsive">
              <table className="table table-bordered table-sm mb-0 main-table">
                <thead className="bg-light">
                  <tr className="bg-green">
                    <th>User Name</th>
                    <th>Message Log</th>
                    <th>Action</th>
                    <th>Date Time</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <Loader />
                  ) : auditData?.data?.length > 0 ? (
                    auditData?.data?.map((item, index) => (
                      <tr key={index}>
                        <td>{item?.CreatedName}</td>
                        <td>{item?.Message}</td>
                        <td>{item?.ActionLabel}</td>
                        <td>
                          {moment(item?.CreatedAt).format("DD-MM-YYYY hh:mm A")}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="text-center">
                        No Data Found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <Pagination
              handlePageChange={handlePageChange}
              listingData={auditData?.data}
              totalResults={auditData?.total}
              totalPages={auditData?.totalPages}
              currentPage={auditData?.currentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
