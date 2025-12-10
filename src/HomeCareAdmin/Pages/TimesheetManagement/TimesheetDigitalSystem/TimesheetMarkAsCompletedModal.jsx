/* eslint-disable react/prop-types */

import { useSelector } from "react-redux";

export default function TimesheetMarkAsCompletedModal({ sendData, MarkasCompleteTimesheetMgmt }) {
  let btnLoader = useSelector(
    (state) =>
      state.apiStatus.loading[`mark-as-complete-timesheet-${sendData?.UniqueCode}`]
  );

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="mark-completed-modal"
      tabIndex={-1}
      aria-labelledby="createFolderModalLabel"
      aria-hidden="true"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
    >
      <div className="modal-dialog modal-dialog-centered modal-md">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title" id="#">
              Mark Timesheet as Completed
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="mark-as-complete-timesheet-modal-close"
              aria-label="Close"
            />
          </div>
          <div className="modal-body p-3">
            <h1 className="text-center text-[20px]  my-5">
              Are you sure you want to mark this timesheet as completed?
            </h1>
          </div>
          <div className="modal-footer  m-0 bg-light">
            <div className="hstack gap-2 justify-content-end mt-3">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-dismiss="modal"
                id="clear-modal-close"
              >
                <i className="ri-close-line align-bottom" /> Close
              </button>
              <button
                className="btn btn-primary btn-primary-new btn-padding"
                onClick={() => MarkasCompleteTimesheetMgmt(sendData?.UniqueCode)}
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
                    Marking...
                  </div>
                ) : (
                  <>
                    <i className="ri-check-double-line align-bottom" /> Yes, Mark Completed
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
