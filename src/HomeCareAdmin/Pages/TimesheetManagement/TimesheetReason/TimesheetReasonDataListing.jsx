import React, { useEffect } from "react";
import { Link } from "react-router-dom";

export default function TimesheetReasonDataListing({
  reasonData,
  OpenModal,
  getReasonId,
}) {
  return (
    <>
      {reasonData?.length > 0 ? (
        reasonData?.map((item, i) => {
          return (
            <tr key={i}>
              <td className="p-2 text-end">{i + 1}</td>
              <td className="p-2">{item.ReasonName}</td>
              <td className="sm-btn action-buttons text-end pe-3">
                <button
                  type="button"
                  className="btn btn-primary btn-primary-new  btn-sm me-1"
                  data-bs-toggle="modal"
                  data-bs-target={`#editReason`}
                  onClick={() => {
                    getReasonId(item.Id);
                  }}
                >
                  <Link  data-tooltip="Edit">
                    <i className="ri-pencil-line label-icon align-middle "></i>
                  </Link>
                </button>
                <Link  data-tooltip="Edit"></Link>
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new  btn-sm"
                  data-bs-toggle="modal"
                  data-bs-target={`#timesheet-reason-delete-${item.Id}`}
                  onClick={() => OpenModal(item.Id, item)}
                >
                  <Link  data-tooltip="Edit"></Link>
                  <Link to="#">
                    <i className="ri-delete-bin-fill label-icon align-middle" />
                  </Link>
                </button>
              </td>
            </tr>
          );
        })
      ) : (
        <tr>
          <td colSpan={3} className=" text-center border-0">
            No Data Found
          </td>
        </tr>
      )}
    </>
  );
}
