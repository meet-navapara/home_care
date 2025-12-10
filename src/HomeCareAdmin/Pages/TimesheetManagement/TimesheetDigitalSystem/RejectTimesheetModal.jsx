import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

import { TimesheetRejectReason } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import Loader from "../../../../Utility/Loader/Loader";

// ✅ Yup Schema
const schema = yup.object().shape({
  Phone: yup
    .string()
    .required("Phone number is required")
    .matches(
      /^\(\d{3}\) \d{3}-\d{4}$/,
      "Phone number must be in the format (XXX) XXX-XXXX"
    ),
  RejectReason: yup
    .string()
    .required("Reject reason is required")
    .max(500, "Reject reason cannot exceed 500 characters"),
});

export default function RejectTimesheetModal({
  timesheetListFunc,
  sendData,
  filters,
  setSelectedReason,
}) {
  const dispatch = useDispatch();
  console.log(sendData);
  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.[`reject-btn-${sendData?.UniqueCode}`]
  );
  const loading = useSelector(
    (state) => state?.timesheet?.loading?.GetRejectTimesheetTemplates
  );

  const apiErrors = useSelector((state) => state?.apiStatus?.error);
  const TemplateRejectReason = useSelector((state) =>
    state?.timesheet?.reject_timesheet_templates?.data?.filter(
      (t) => t.StatusFlag == true
    )
  );
  console.log(TemplateRejectReason);

  // ✅ React Hook Form setup with Yup resolver
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      RejectReason: "",
      TemplateId: "",
      Phone: "",
    },
  });

  const selectedTemplateId = watch("TemplateId");
  console.log(sendData);
  // ✅ Auto-fill RejectReason from selected template
  if (sendData?.NotificationTextNumber) {
    setValue("Phone", formatPhoneNumber(sendData?.NotificationTextNumber));
  }
  useEffect(() => {
    if (selectedTemplateId) {
      const selectedTemplate = TemplateRejectReason?.find(
        (t) => t.Id === selectedTemplateId
      );
      if (selectedTemplate?.TemplateContent) {
        setValue("RejectReason", selectedTemplate.TemplateContent);
      }
    }
  }, [selectedTemplateId, sendData, TemplateRejectReason, setValue]);

  // ✅ Submit handler
  const onSubmit = async (data) => {
    const payload = {
      RejectReason: data?.RejectReason?.trim(),
      Phone: data?.Phone,
    };

    try {
      await dispatch(
        TimesheetRejectReason({
          id: sendData?.UniqueCode,
          data: payload,
          buttonKey: `reject-btn-${sendData?.UniqueCode}`,
        })
      )
        .unwrap()
        .then(() => {
          document.getElementById("reject-timesheet-modal-close").click();
          timesheetListFunc(filters || "");
          setSelectedReason("");
          reset();
        });
    } catch (err) {
      console.error("Reject failed:", err);
    }
  };

  // ✅ Handle API validation errors
  useEffect(() => {
    if (apiErrors) {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="reject-timesheet-modal"
      tabIndex={-1}
      aria-hidden="true"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
    >
      <div className="modal-dialog modal-dialog-centered modal-md">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-info-subtle">
            <h5 className="modal-title">Reject Timesheet</h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="reject-timesheet-modal-close"
              aria-label="Close"
              onClick={() => reset()}
            />
          </div>
          {loading ? (
            <div className="relative h-[300px]">
              <Loader className="mt-5" />
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="modal-body p-3">
                {/* Template Dropdown */}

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
                <div className="mb-2 form-select-new">
                  <label className="mb-0">Select Template</label>
                  <select className="form-select" {...register("TemplateId")}>
                    <option value="">Select Template</option>
                    {TemplateRejectReason?.map((item) => (
                      <option key={item.Id} value={item.Id}>
                        {item.TemplateTitle}
                      </option>
                    ))}
                  </select>
                </div>
                {/* ✅ Reject Reason */}
                <div className="mb-3">
                  <label htmlFor="notes" className="form-label">
                    Reason
                  </label>
                  <textarea
                    id="notes"
                    className={`form-control h-[150px] ${
                      errors?.RejectReason ? "is-invalid" : ""
                    }`}
                    placeholder="Enter reason for rejection"
                    rows={5}
                    {...register("RejectReason")}
                  />
                  {errors?.RejectReason && (
                    <div className="invalid-feedback d-block">
                      {errors?.RejectReason?.message}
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
                    onClick={() => reset()}
                  >
                    <i className="ri-close-line align-bottom"></i>
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary btn-primary-new btn-padding"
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
                        Rejecting...
                      </div>
                    ) : (
                      <>
                        <i className="ri-draft-line me-2" />
                        Reject
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
