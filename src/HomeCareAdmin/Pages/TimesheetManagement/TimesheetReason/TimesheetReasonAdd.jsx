import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addTimeSheetMgmtReasons } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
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

export default function TimesheetReasonAdd({ reasonDataFunc }) {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema), // Integrate Yup schema with react-hook-form
  });

  const { loading } = useSelector((state) => state.apiStatus);
  const apiErrors = useSelector((state) => state.apiStatus.error);

  // Update form errors when Redux API errors change
  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  // Handle form submission
  const onSubmit = async (data) => {
    const payload = {
      ...Object.fromEntries(
        Object.entries(data).map(([key, value]) => [
          key,
          typeof value === "string" ? value?.trim() : value, // Trim only if value is a string
        ])
      ),
    };

    dispatch(
      addTimeSheetMgmtReasons({ formData: payload, buttonKey: "addReason" })
    )
      .unwrap()
      .then(() => {
        reset(); // Reset form after submission
        reasonDataFunc();
      });
  };

  return (
    <>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <div className="row agency-row items-end">
          <div className="col-lg-5">
            <label htmlFor="basiInput" className="form-label mb-0">
              Reason
            </label>
            <div className="input-group">
              <input
                {...register("ReasonName")}
                type="text"
                className={`form-control form-control-sm w-100 ${
                  errors.ReasonName ? "is-invalid" : ""
                }`}
                id="inlineFormInputGroupUsername"
                placeholder="Reason"
              />
            </div>
            {errors.ReasonName && (
              <p className="invalid-feedback block leading-[normal]">
                {errors.ReasonName.message}
              </p>
            )}
          </div>
          <div className="col-lg-4 pt-3">
            <button
              type="submit"
              className="btn btn-success btn-sm ft-13 btn-success-new shadow"
              disabled={loading["addReason"]}
            >
              {loading["addReason"] ? (
                <div className="flex items-center gap-2">
                  <div
                    className="spinner-border h-[15px] w-[15px] text-light"
                    role="status"
                  >
                    <span className="sr-only">Loading...</span>
                  </div>
                  Add Reason
                </div>
              ) : (
                <>Add Reason</>
              )}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
