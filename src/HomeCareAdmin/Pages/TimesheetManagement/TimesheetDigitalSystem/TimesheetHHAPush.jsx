import React from "react";

import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import { TimeSheetMgmtHHAPush } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

export default function TimesheetHHAPush({
  timesheetListFunc,
  sendId,
  sendData,
  filters,
  setTimesheetData,
  timesheetData,
}) {
  const { id } = useParams();
  console.log("timesheetData1", id);
  const dispatch = useDispatch();
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading?.[`hha-push-timesheet-${sendId}`]
  );
  console.log("timesheetData2", timesheetData);
  const handleHHaPush = async () => {
    await dispatch(
      TimeSheetMgmtHHAPush({
        id: sendId,
        buttonKey: `hha-push-timesheet-${sendId}`,
      })
    )
      .unwrap()
      .then(() => {
    const updatedTimesheetData = id
      ? {
          ...timesheetData,

          visitData: {
            ...timesheetData?.visitData,
            IsPushHHAFlag: 1,
          },
        }
      : {
          ...timesheetData,
          data: timesheetData?.data?.map((item) =>
            item.UniqueCode == sendData?.UniqueCode
              ? { ...item, IsPushHHAFlag: 1 }
              : item
          ),
        };
    console.log("timesheetData3", updatedTimesheetData);
    setTimesheetData(updatedTimesheetData);
    document.getElementById("hha-push-btn-close").click();
    });
  };
  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="hha-push-modal"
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
              HHA Push
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="hha-push-btn-close"
              aria-label="Close"
            />
          </div>

          <div className="modal-body  px-3 py-5">
            <h3 className="fs-20 text-center">
              Are you sure you want to push this data to HHA?
            </h3>
          </div>

          <div className="modal-footer m-0 bg-light">
            <div className="hstack gap-2 justify-content-end mt-3">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-dismiss="modal"
              >
                <i className="ri-close-line align-bottom" />
                Close
              </button>
              <button
                type="button"
                onClick={() => handleHHaPush()}
                className="btn btn-primary flex items-center btn-primary-new btn-padding"
                id="addNewFolder"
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
                    Push
                  </div>
                ) : (
                  <>
                    <i className="ri-share-forward-fill  me-1" />
                    Push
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
