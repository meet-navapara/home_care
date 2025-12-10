import React from "react";

import { useDispatch, useSelector } from "react-redux";
import { deleteTimeSheetMgmtReasons } from "../../../../Redux/Thunks/Admin/TimesheetThunks";

export default function TimesheetReasonDelete({ id, data, reasonDataFunc }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.apiStatus);

  const DeleteTimesheetReason = async (id) => {
    await dispatch(
      deleteTimeSheetMgmtReasons({
        id,
        buttonKey: `timesheet-reason-delete-${id}`,
      })
    )
      .unwrap()

      .then(() => {
        document.getElementById(`timesheet-reason-delete-close${id}`).click();
        reasonDataFunc();
      });
  };

  return (
    <>
      {/*modal edit phone carrier*/}
      <div
        className="modal fade zoomIn chatbox-modal"
        id={`timesheet-reason-delete-${id}`}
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
                Delete Reasons
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id={`timesheet-reason-delete-close${id}`}
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <h1 className="text-center text-[20px] my-5">
                Do you want to delete {data?.CarrierName} Reason ?
              </h1>
            </div>

            <div className="modal-footer m-0 bg-light">
              <div className="hstack gap-2 justify-content-end mt-3">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  No
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-primary-new btn-padding"
                  id="addNewFolder"
                  onClick={() => {
                    DeleteTimesheetReason(id);
                  }}
                  disabled={loading[`timesheet-reason-delete-${id}`]}
                >
                  {loading[`timesheet-reason-delete-${id}`] ? (
                    <div className="flex items-center gap-2">
                      <div
                        className="spinner-border h-[15px] w-[15px] text-light"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                      Yes
                    </div>
                  ) : (
                    <>
                      <i className="ri-check-line me-1" /> Yes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* END layout-wrapper */}
    </>
  );
}
