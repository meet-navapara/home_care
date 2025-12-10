import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { TimesheetApprovalReq } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import Loader from "../../../../Utility/Loader/Loader";

export default function TimesheetApprovedReq({
  setTimesheetData,
  timesheetData,
  timesheetListFunc,
  sendData,
  filters,
}) {
  const dispatch = useDispatch();
  const loading = useSelector(
    (state) => state?.timesheet?.loading?.GetRequestEditTemplates
  );
  console.log(loading);

  const TemplateEditRequest = useSelector((state) =>
    state?.timesheet?.request_edit_templates?.data?.filter(
      (t) => t.StatusFlag == true
    )
  );
  console.log(TemplateEditRequest);
  const btnLoader1 = useSelector(
    (state) =>
      state?.apiStatus?.loading?.[`approval-btn-${sendData?.UniqueCode}-0`]
  );
  const btnLoader2 = useSelector(
    (state) =>
      state?.apiStatus?.loading?.[`approval-btn-${sendData?.UniqueCode}-1`]
  );
  const apiErrors = useSelector((state) => state?.apiStatus?.error);

  const [comment, setComment] = useState("");
  const onSubmit = async (type) => {
    const data = {
      VisitId: sendData?.UniqueCode,

      Comment: comment,
      Approval: type,
    };
    if (sendData?.IVRCallInRequestedReason) {
      data.IVRCallInRequested = sendData?.IVRCallInRequested;
    }
    if (sendData?.IVRCallOutRequestedReason) {
      data.IVRCallOutRequested = sendData?.IVRCallOutRequested;
    }
    // approve or reject logic
    await dispatch(
      TimesheetApprovalReq({
        data,
        buttonKey: `approval-btn-${sendData?.UniqueCode}-${type}`,
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("approve-request-modal-close").click();
        setComment("");
        const updatedTimesheetData = {
          ...timesheetData,
          data: timesheetData?.data?.map((item) =>
            item.UniqueCode === sendData?.UniqueCode &&
            sendData?.IVRCallInRequestedReason
              ? { ...item, IVRCallInRequested: type === 0 ? 3 : 2 }
              : item.UniqueCode === sendData?.UniqueCode &&
                sendData?.IVRCallOutRequestedReason
              ? { ...item, IVRCallOutRequested: type === 0 ? 3 : 2 }
              : item
          ),
        };
        setTimesheetData(updatedTimesheetData);
        // timesheetListFunc(filters || "");
      });
  };

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="approve-request-modal"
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
              Approve Request
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              onClick={() => setComment("")}
              id="approve-request-modal-close"
              aria-label="Close"
            />
          </div>
          {loading ? (
            <div className="relative h-[300px]">
              <Loader className="mt-5" />
            </div>
          ) : (
            <>
              <div className="modal-body p-3">
                {/* Template Dropdown */}
                <div className="mb-2 form-select-new">
                  <label className="mb-0">Select Template</label>
                  <select
                    className="form-select"
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      const selectedTemplate = TemplateEditRequest?.find(
                        (t) => t.Id.toString() === selectedId
                      );

                      if (selectedTemplate) {
                        // Auto-fill the textarea with TemplateContent
                        setComment(selectedTemplate.TemplateContent || "");
                      }
                    }}
                  >
                    <option value="">
                      Select Template
                    </option>
                    {TemplateEditRequest?.map((item) => (
                      <option key={item.Id} value={item.Id}>
                        {item.TemplateTitle}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="" className="form-label">
                    Comment <span className="text-danger">*</span>
                  </label>
                  <textarea
                    onChange={(e) => setComment(e.target.value)}
                    className={`form-control h-[150px] ${
                      apiErrors?.Comment ? "is-invalid" : ""
                    }`}
                    placeholder="Enter comment"
                    rows={1}
                    value={comment}
                  />
                  {apiErrors?.Comment && (
                    <div className="invalid-feedback d-block">
                      {apiErrors?.Comment}
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-footer m-0 bg-light">
                <div className="hstack gap-2 justify-content-end mt-3">
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new btn-padding"
                    // data-bs-dismiss="modal"
                    onClick={() => onSubmit(0)}
                    disabled={btnLoader1 || btnLoader2}
                  >
                    {btnLoader1 ? (
                      <div className="flex items-center gap-2">
                        <div
                          className="spinner-border h-[15px] w-[15px] text-light"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                        Reject
                      </div>
                    ) : (
                      <>
                        <i className="ri-close-line align-bottom" />
                        Reject
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-primary-new btn-padding"
                    id="addNewFolder"
                    disabled={btnLoader2 || btnLoader1}
                    onClick={() => onSubmit(1)}
                  >
                    {btnLoader2 ? (
                      <div className="flex items-center gap-2">
                        <div
                          className="spinner-border h-[15px] w-[15px] text-light"
                          role="status"
                        >
                          <span className="sr-only">Loading...</span>
                        </div>
                        Approve
                      </div>
                    ) : (
                      <>
                        <i className="ri-send-plane-fill me-2" />
                        Approve
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
