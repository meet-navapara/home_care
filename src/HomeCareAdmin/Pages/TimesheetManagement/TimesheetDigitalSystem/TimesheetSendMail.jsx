/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { TimeSheetMgmtSendMail } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

// Define Yup validation schema
const schema = yup.object().shape({
  Email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),
});

export default function TimesheetSendMail({
  timesheetListFunc,
  sendMailId,
  sendMailData,
  filters,
}) {
  const {
    register,
    handleSubmit,
    clearErrors,
    setValue,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema), // Integrate Yup schema with react-hook-form
  });
  const dispatch = useDispatch();

  let btnLoader = useSelector(
    (state) => state.apiStatus.loading[`send-mail-${sendMailId}`]
  );

  let apiErrors = useSelector((state) => state?.apiStatus?.error || {});
  const dbCheck = useSelector((state) => state.auth?.db_check);

  useEffect(() => {
    setValue("Email", sendMailData?.NotificationEmail);
  }, [sendMailData, setValue]);

  const handleUpdate = async (data) => {
    dispatch(
      TimeSheetMgmtSendMail({
        id: sendMailId,
        formData: data,
        buttonKey: `send-mail-${sendMailId}`,
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("send-mail-btn-close").click();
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
    <>
      <div
        className="modal fade zoomIn chatbox-modal"
        id="send-mail-timesheet-modal"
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
                id="send-mail-btn-close"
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
              {dbCheck?.SMTPMessage && (
                <div
                  className="alert rounded-0 mb-0 alert-info flex items-center gap-1"
                  role="alert"
                >
                  <i className="ri-information-line text-sm"></i>{" "}
                  <span className="alert-text">{dbCheck?.SMTPMessage}</span>
                </div>
              )}
              <div className="modal-body p-3">
                <div className="row">
                  <div className="col-lg-12 mb-3">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Caregiver Mail
                    </label>
                    <div className="input-group">
                      <input
                        autoComplete="off"
                        type="email"
                        className={`form-control form-control-sm w-100 ${
                          errors.Email ? "is-invalid" : ""
                        }`}
                        id="inlineFormInputGroupUsername"
                        placeholder="Email"
                        {...register("Email")}
                        onChange={(e) => setValue("Email", e.target.value)}
                      />
                    </div>
                    {errors.Email && (
                      <p className="invalid-feedback block leading-[normal]">
                        {errors.Email.message}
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
                  >
                    <i className="ri-close-line align-bottom" />
                    Close
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary btn-primary-new btn-padding"
                    id="addNewFolder"
                    disabled={dbCheck?.SMTPMessage || btnLoader}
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
    </>
  );
}
