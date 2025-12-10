/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { TimeSheetMgmtSendPDFMail } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import Loader from "../../../../Utility/Loader/Loader";
import { PDFHtmlContent } from "../PDFHtmlContent";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

// Define Yup validation schema
const schema = yup.object().shape({
  Email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),
});

export default function TimesheetSendMailPDF({
  timesheetListFunc,
  sendMailId,
  sendMailData,
  dataView,
  loader,
  filters,
}) {
  const {
    register,
    handleSubmit,
    clearErrors,
    setValue,
    setError,
    reset,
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

  const logoImg = dataView?.OrgLogo;
  const cSignature = dataView?.visitData?.CaregiverSignatureBase64;
  const pSignature = dataView?.visitData?.PatientSignatureBase64;

  const htmlContent =
    dataView && PDFHtmlContent(dataView, logoImg, cSignature, pSignature);

  const handleUpdate = async (data) => {
    const finalData = {
      ...data,
      HtmlContent: "123", // append your html content here
    };
    dispatch(
      TimeSheetMgmtSendPDFMail({
        id: sendMailId,
        formData: finalData,
        buttonKey: `send-mail-${sendMailId}`,
      })
    )
      .unwrap()
      .then(() => {
        document.getElementById("send-mail-pdf-btn-close").click();
        timesheetListFunc(filters);
        reset();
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
      id="send-mail-pdf-modal"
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
              Send PDF Mail
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="send-mail-pdf-btn-close"
              aria-label="Close"
              onClick={() => {
                clearErrors();
              }}
            />
          </div>
          <form onSubmit={handleSubmit(handleUpdate)} method="PUT">
            {dbCheck?.SMTPMessage && (
              <div
                className="alert rounded-0 mb-0 alert-info flex items-center"
                role="alert"
              >
                <i className="ri-information-line text-sm"></i>{" "}
                <span className="alert-text">{dbCheck?.SMTPMessage}</span>
              </div>
            )}
            <div className="modal-body p-3">
              {loader ? (
                <div className="relative h-[100px]">
                  <Loader />
                </div>
              ) : (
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
              )}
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
  );
}
