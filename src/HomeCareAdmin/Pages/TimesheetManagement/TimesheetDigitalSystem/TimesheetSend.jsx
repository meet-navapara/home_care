import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import { TimeSheetMgmtSendSMS } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

// Define Yup validation schema
const schema = yup.object().shape({
  Phone: yup
    .string()
    .required("Phone number is required")
    .matches(
      /^\(\d{3}\) \d{3}-\d{4}$/,
      "Phone number must be in the format (XXX) XXX-XXXX"
    ),
});

export default function TimesheetSend({
  timesheetListFunc,
  sendId,
  sendData,
  filters,
}) {
  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema), // Integrate Yup schema with react-hook-form
  });
  const dispatch = useDispatch();

  let btnLoader = useSelector(
    (state) => state.apiStatus.loading[`send-sms-${sendId}`]
  );

  let apiErrors = useSelector((state) => state?.apiStatus?.error || {});

  const dbCheck = useSelector((state) => state.auth?.db_check);

  useEffect(() => {
    setValue("Phone", formatPhoneNumber(sendData?.NotificationTextNumber));
  }, [sendData, setValue]);

  const handleUpdate = async (data) => {
    dispatch(
      TimeSheetMgmtSendSMS({
        id: sendId,
        formData: data,
        buttonKey: `send-sms-${sendId}`,
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("send-sms-btn-close").click();
        timesheetListFunc(filters);
      });
  };

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="send-phone-timesheet-modal"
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
              Send Timesheet Link
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="send-sms-btn-close"
              aria-label="Close"
              onClick={() => {
                clearErrors();
              }}
            />
          </div>
          <form
            onSubmit={handleSubmit(handleUpdate)}
            className="relative"
            method="PUT"
          >
            {dbCheck?.SMSMessage && (
              <div className="alert rounded-0 mb-0 alert-info flex items-center gap-1" role="alert">
               <i className="ri-information-line text-sm"></i> <span className="alert-text">{dbCheck?.SMSMessage}</span>
              </div>
            )}
            <div className="modal-body p-3">
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <label htmlFor="basiInput" className="form-label mb-0">
                    Caregiver Phone Number
                  </label>
                  <div className="input-group">
                    <input
                      autoComplete="off"
                      type="text"
                      className={`form-control form-control-sm w-100 ${
                        errors.Phone ? "is-invalid" : ""
                      }`}
                      id="inlineFormInputGroupUsername"
                      placeholder="(XXX) XXX-XXXX"
                      {...register("Phone")}
                      onChange={(e) =>
                        setValue("Phone", formatPhoneNumber(e.target.value))
                      }
                      maxLength={14}
                    />
                  </div>
                  {errors.Phone && (
                    <p className="invalid-feedback block leading-[normal]">
                      {errors.Phone.message}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div className="modal-footer m-0 bg-light">
              <div className="hstack gap-2 justify-content-end mt-3">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                  onClick={() => {
                    clearErrors();
                  }}
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  id="addNewFolder"
                  disabled={dbCheck?.SMSMessage || btnLoader}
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
