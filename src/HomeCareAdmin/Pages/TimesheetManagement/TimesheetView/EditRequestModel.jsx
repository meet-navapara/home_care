import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  TimeSheetGroupEditRequest,
  TimeSheetMgmtViewEditRequest,
  TimeSheetSingleEditRequest,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";

export default function EditRequestModel({
  sendIVRClockIn,
  sendIVRClockOut,
  onLoadAPI,
  visitId,
  setIVRCallInRequestedReason,
  setIVRCallOutRequestedReason,
  IVRCallInRequestedReason,
  IVRCallOutRequestedReason,
}) {
  const { id } = useParams();
  const dispatch = useDispatch();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const btnLoader = useSelector(
    (state) => state.apiStatus?.loading?.send_edit_time_request
  );

  const dataBase = {
    VisitId: visitId ? visitId : id,
    IVRCallInRequested: sendIVRClockIn,
    IVRCallOutRequested: sendIVRClockOut,
  };

  const sendRequest = async (formData) => {
    const role = JSON.parse(localStorage.getItem("authToken"))?.role;
    const data = {
      ...dataBase,
      ...(IVRCallInRequestedReason && {
        IVRCallInRequestedReason: formData.IVRCallInRequestedReason,
      }),
      ...(IVRCallOutRequestedReason && {
        IVRCallOutRequestedReason: formData.IVRCallOutRequestedReason,
      }),
    }; 

    let actionThunk;

    if (
      location.pathname.split("/")[1] === "t" &&
      role === "guest_timesheet_user"
    ) {
      actionThunk = TimeSheetSingleEditRequest;
    } else if (
      location.pathname.split("/")[1] === "group-t" &&
      role === "guest_timesheet_user"
    ) {
      actionThunk = TimeSheetGroupEditRequest;
    } else {
      actionThunk = TimeSheetMgmtViewEditRequest;
    }

    await dispatch(
      actionThunk({
        data,
        buttonKey: "send_edit_time_request",
        ...(role === "guest_timesheet_user"
          ? { headers: { "x-guest-access": true } }
          : {}),
      })
    )
      .unwrap()
      .then(() => {
        // safely hide modal
        onLoadAPI();
        document.getElementById("send-request-modal-close")?.click();
        setIVRCallInRequestedReason(false);
        setIVRCallOutRequestedReason(false);
        reset();
      });
  };

  const reasonValue = watch(
    IVRCallInRequestedReason
      ? "IVRCallInRequestedReason"
      : "IVRCallOutRequestedReason",
    ""
  );

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="send-request-modal"
      tabIndex={-1}
      aria-labelledby="createFolderModalLabel"
      aria-hidden="true"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
    >
      <div className="modal-dialog modal-dialog-centered modal-md">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title">Send Request</h5>
            <button
              type="button"
              className="btn-close"
              onClick={() => {
                setIVRCallInRequestedReason(false);
                setIVRCallOutRequestedReason(false);
              }}
              id="send-request-modal-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>

          <form onSubmit={handleSubmit(sendRequest)}>
            <div className="modal-body px-3 py-3">
              <div className="mb-3">
                <label htmlFor="reason" className="form-label">
                  Reason <span className="text-danger">*</span>
                </label>
                <textarea
                  id="reason"
                  className={`form-control ${
                    errors.reason ? "is-invalid" : ""
                  }`}
                  rows="3"
                  maxLength={500}
                  {...register(
                    IVRCallInRequestedReason
                      ? "IVRCallInRequestedReason"
                      : "IVRCallOutRequestedReason",
                    {
                      required: "Reason is required",
                      maxLength: {
                        value: 500,
                        message: "Maximum 500 characters allowed",
                      },
                    }
                  )}
                ></textarea>
                <small className="text-muted d-block">
                  {reasonValue.length}/500 characters
                </small>
                {errors.reason && (
                  <div className="invalid-feedback">
                    {errors.reason.message}
                  </div>
                )}
              </div>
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
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  disabled={btnLoader || reasonValue.length === 0}
                >
                  {btnLoader ? (
                    <div className="flex items-center gap-2">
                      <div
                        className="spinner-border h-[15px] w-[15px] text-light"
                        role="status"
                      >
                        <span className="sr-only">Loading...</span>
                      </div>
                      Send
                    </div>
                  ) : (
                    <>
                      <i className="ri-send-plane-fill me-2" />
                      Send
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
