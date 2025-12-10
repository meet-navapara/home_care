import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TemplateEdit } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";

const templateSchema = yup.object().shape({
  TemplateName: yup.string().required("Template name is required")
  .max(100, "Max 100 word allowed"),

  TemplateMessage: yup
    .string()
    .required("Message is required")
    .max(500, "Max 500 words allowed"),
});

export default function EditTemplate({ editData, getTemplates }) {
  const dispatch = useDispatch();
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading["edit-template"]
  );
  const apiErrors = useSelector(
    (state) => state.apiStatus.error?.["edit-template"]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
    setValue,
  } = useForm({
    resolver: yupResolver(templateSchema),
    defaultValues: {
      TemplateName: "",
      TemplateMessage: "",
      Unicode: "",
    },
  });

  useEffect(() => {
    if (editData) {
      setValue("TemplateName", editData.TemplatesName || "");
      setValue("TemplateMessage", editData.TemplatesMessage || "");
      setValue("Unicode", editData.Unicode ? "1" : "0");
    }
  }, [editData, setValue]);

  const onSubmit = async (data) => {
    const formattedData = {
      TemplateName: data.TemplateName,
      TemplateMessage: data.TemplateMessage,
      Unicode: data.Unicode === "1",
    };

    const buttonKey = "edit-template";

    try {
      const res = await dispatch(
        TemplateEdit({ id: editData.Id, data: formattedData, buttonKey })
      ).unwrap();
      if (res?.message) {
        getTemplates();
        document.getElementById("editModel-close")?.click();
      }
    } catch (err) {
      console.error("Edit template failed:", err);
    }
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
      className="modal zoomIn chatbox-modal"
      id="EditTemplates"
      tabIndex={-1}
      aria-labelledby="createFolderModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title" id="#">
              Edit Template
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="editModel-close"
              aria-label="Close"
            />
          </div>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="modal-body p-3">
              <div className="row mb-3">
                <div className="col-12 mb-3">
                  <label className="form-label mb-0 text-dark fs-16 ">
                    Template Name<span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register("TemplateName")}
                    className={`form-control form-control-sm w-100 ${
                      errors.TemplateName ? "is-invalid" : ""
                    }`}
                  />
                  {errors.TemplateName && (
                    <div className="invalid-feedback">
                      {errors.TemplateName.message}
                    </div>
                  )}
                </div>
                <div className="col-12 mb-3">
                  <label className="form-label mb-0 text-dark fs-16">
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
                  <label className="form-label mb-0 text-dark fs-16 ">
                    Unicode
                  </label>
                  <div className="form-select-new">
                    <select
                      className={`form-select form-select-sm`}
                      {...register("Unicode")}
                    >
                      <option value="">Select From</option>
                      <option value="1">Yes</option>
                      <option value="0">No</option>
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
