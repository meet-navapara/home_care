import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../../../Utility/Loader/Loader";
import {
  editTicketingSystem,
  TicketingRootCategories,
} from "../../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { yupResolver } from "@hookform/resolvers/yup";
import { TicketEditCategorySchema } from "../../../../../FormsValidations/Validations";




export default function EditTicketCategories({
  updateCategory,
  categoryId,
  filters,
  getCategoriesData,
}) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(TicketEditCategorySchema),
    defaultValues: {
      ParentId: updateCategory?.ParentId?.trim() || "",
      Category: updateCategory?.Category?.trim() || "",
      Status: updateCategory?.Status ?? true,
    },
  });

  const dispatch = useDispatch();
  const btnLoader = useSelector(
    (state) => state.apiStatus.loading[`editCategories-${categoryId}`]
  );
  const loading = useSelector(
    (state) => state?.ticketing?.loading?.getTicketingSystemById
  );
  const apiErrors = useSelector(
    (state) => state.apiStatus.error?.[`editCategories-${categoryId}`] || {}
  );
  const rootCategories = useSelector(
    (state) => state?.ticketing?.rootCategories
  );

  useEffect(() => {
    dispatch(TicketingRootCategories());
  }, [dispatch]);

  useEffect(() => {
    if (apiErrors && typeof apiErrors === "object") {
      Object.entries(apiErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [apiErrors, setError]);

  useEffect(() => {
    // Update form values when updateCategory prop changes
    reset({
      ParentId: updateCategory?.ParentId?.trim() || "",
      Category: updateCategory?.Category?.trim() || "",
      Status: updateCategory?.Status ?? true,
    });
  }, [updateCategory, reset]);

  const handleUpdate = async (data) => {
    try {
      await dispatch(
        editTicketingSystem({
          id: categoryId,
          formData: {
            ParentId: data.ParentId,
            Category: data.Category,
            Status: data.Status,
          },
          buttonKey: `editCategories-${categoryId}`,
        })
      ).unwrap();
      document.getElementById("UpdateBtn-close").click();
      getCategoriesData(filters);
    } catch (error) {
      // Errors handled via apiErrors in useEffect
    }
  };

  return (
    <div>
      <div
        className="modal fade zoomIn chatbox-modal"
        id="editCategories"
        tabIndex={-1}
        aria-labelledby="editCategoriesModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle">
              <h5 className="modal-title" id="editCategoriesModalLabel">
                Edit Categories
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="UpdateBtn-close"
                aria-label="Close"
                onClick={() => {
                  clearErrors();
                  reset();
                }}
              />
            </div>
            <form onSubmit={handleSubmit(handleUpdate)} className="relative">
              {loading ? (
                <Loader />
              ) : (
                <div className="modal-body p-3">
                  <div className="row">
                    <div className="col-lg-6 mb-3">
                      <label htmlFor="ParentId" className="form-label mb-0">
                        Parent Category
                      </label>
                      <select
                        id="ParentId"
                        className={`form-select form-select-sm ${
                          errors.ParentId ? "is-invalid" : ""
                        }`}
                        {...register("ParentId")}
                      >
                        <option value="">Root</option>
                        {rootCategories?.map((item) => (
                          <option key={item.Id} value={item.Id}>
                            {item.Category}
                          </option>
                        ))}
                      </select>
                      {errors.ParentId && (
                        <div className="invalid-feedback">
                          {errors.ParentId.message}
                        </div>
                      )}
                    </div>
                    <div className="col-lg-6 mb-3">
                      <label htmlFor="Category" className="form-label mb-0">
                        Category <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="Category"
                        maxLength={100}
                        autoComplete="off"
                        className={`form-control form-control-sm ${
                          errors.Category ? "is-invalid" : ""
                        }`}
                        placeholder="Enter category"
                        {...register("Category")}
                      />
                      {errors.Category && (
                        <div className="invalid-feedback">
                          {errors.Category.message}
                        </div>
                      )}
                    </div>
                    <div className="col-lg-6 mb-3">
                      <label htmlFor="Status" className="form-label mb-0">
                        Select Status <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="Status"
                        className={`form-select form-select-sm ${
                          errors.Status ? "is-invalid" : ""
                        }`}
                        {...register("Status")}
                      >
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                      </select>
                      {errors.Status && (
                        <div className="invalid-feedback">
                          {errors.Status.message}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
              <div className="modal-footer m-0 bg-light">
                <div className="hstack gap-2 justify-content-end">
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new btn-padding"
                    data-bs-dismiss="modal"
                    onClick={() => {
                      clearErrors();
                      reset();
                    }}
                  >
                    <i className="ri-close-line align-bottom me-1" />
                    Close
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
