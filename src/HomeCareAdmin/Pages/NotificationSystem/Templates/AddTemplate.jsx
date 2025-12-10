import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { PostTemplate } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const templateSchema = yup.object().shape({
  TemplateName: yup.string().required("Template name is required")
  .max(100, "Max 100 word allowed"),

  TemplateMessage: yup
    .string()
    .required("Message is required")
    .max(500, "Max 500 words allowed"),
});

export default function AddTemplate({ getTemplates }) {
  const dispatch = useDispatch();
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading["add-template"]
  );
  const apiErrors = useSelector(
    (state) => state.apiStatus.error
  );

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(templateSchema),
    defaultValues: {
      TemplateName: "",
      TemplateMessage: "",
      Unicode: "",
    },
  });

  const onSubmit = async (data) => {
    const formattedData = {
      ...data,
      Unicode: data.Unicode === "true" ? true : false,
    };
    await dispatch(
      PostTemplate({ data: formattedData, buttonKey: "add-template" })
    )
      .unwrap()
      .then(() => {
        getTemplates();
        document.getElementById("template-btn-close").click();
      });
  };

  const handleClose = () => {
    reset();
    dispatch(clearError());
  };

  useEffect(() => {
    if (apiErrors) {
      if (typeof apiErrors === "object") {
        Object.entries(apiErrors).forEach(([field, message]) => {
          setError(field, { type: "manual", message });
        });
      }
    }
  }, [apiErrors]);

  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="AddTemplates"
      tabIndex={-1}
      aria-labelledby="createFolderModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title" id="#">
              Add Template
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="template-btn-close"
              aria-label="Close"
              onClick={handleClose}
            />
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="modal-body p-3">
              <div className="row mb-3">
                <div className="col-12 mb-3">
                  <label className="form-label mb-0 text-dark">
                    Template Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control form-control-sm w-100 ${
                      errors.TemplateName ? "is-invalid" : ""
                    }`}
                    {...register("TemplateName")}
                  />
                  {errors.TemplateName && (
                    <div className="invalid-feedback">
                      {errors.TemplateName.message}
                    </div>
                  )}
                </div>
                <div className="col-12 mb-3">
                  <label className="form-label mb-0 text-dark">
                    Message<span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={6}
                    className={`form-control p-2 ${
                      errors.TemplateMessage ? "is-invalid" : ""
                    }`}
                    {...register("TemplateMessage")}
                  />
                  {errors.TemplateMessage && (
                    <div className="invalid-feedback">
                      {errors.TemplateMessage.message}
                    </div>
                  )}
                </div>
                <div className="col-12">
                  <label className="form-label mb-0 text-dark">Unicode</label>
                  <div className="form-select-new">
                    <select
                      className={`form-select form-select-sm`}
                      {...register("Unicode")}
                    >
                      <option value="">Select...</option>
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer m-0 bg-light py-2">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-dismiss="modal"
                onClick={handleClose}
              >
                <i className="ri-close-line align-bottom" />
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success btn-success-new btn-padding"
                id="addNewFolder"
                disabled={btnLoader}
              >
                {btnLoader ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-1"
                      role="status"
                      aria-hidden="true"
                    />
                    Saving...
                  </>
                ) : (
                  "Save"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
