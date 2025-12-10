/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { editTimeSheetMgmtReason } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import Loader from "../../../../Utility/Loader/Loader";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

// Define Yup validation schema
const schema = yup.object().shape({
  ReasonName: yup
    .string()
    .trim()
    .min(3, "Reason must be at least 3 characters long")
    .required("Reason is required"),
});

export default function EditTimesheetReason({
  reasonId,
  updateReason,
  handleUpdateChange,
  reasonDataFunc,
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
    (state) => state.apiStatus.loading[`editReason-${reasonId}`]
  );
  let loading = useSelector(
    (state) => state?.timesheet?.loading?.getTimeSheetMgmtReasonById
  );
  let apiErrors = useSelector(
    (state) => state.apiStatus.error?.[`editReason-${reasonId}`] || {}
  );

  // Sync form value with updateReason prop
  useEffect(() => {
    setValue("ReasonName", updateReason?.ReasonName?.trim() || "");
  }, [updateReason, setValue]);

  const handleUpdate = async (data) => {
    const payload = {
      ReasonName: data.ReasonName.trim(),
    };

    dispatch(
      editTimeSheetMgmtReason({
        id: reasonId,
        formData: payload,
        buttonKey: `editReason-${reasonId}`,
      })
    )
      .unwrap()
      .then((response) => {
        if (response) {
          document.getElementById("UpdateBtn-close").click();
          reasonDataFunc();
        }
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
    <div>
      <div
        className="modal fade zoomIn chatbox-modal"
        id="editReason"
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
                Edit Reason
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="UpdateBtn-close"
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
              <div className="modal-body p-3">
                {loading ? (
                  <div className="relative h-[100px]">
                    <Loader />
                  </div>
                ) : (
                  <div className="row">
                    <div className="col-lg-12 mb-3">
                      <label htmlFor="basiInput" className="form-label mb-0">
                        Reason
                      </label>
                      <div className="input-group">
                        <input
                          autoComplete="off"
                          type="text"
                          className={`form-control form-control-sm w-100 ${
                            errors.ReasonName ? "is-invalid" : ""
                          }`}
                          id="inlineFormInputGroupUsername"
                          {...register("ReasonName")}
                          value={updateReason?.ReasonName || ""}
                          onChange={(e) => {
                            handleUpdateChange(e);
                            setValue("ReasonName", e.target.value, {
                              shouldValidate: true,
                            });
                          }}
                        />
                      </div>
                      {errors.ReasonName && (
                        <p className="invalid-feedback block leading-[normal]">
                          {errors.ReasonName.message}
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
                        Update
                      </div>
                    ) : (
                      <>
                        <i className="ri-restart-line me-2" />
                        Update
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
