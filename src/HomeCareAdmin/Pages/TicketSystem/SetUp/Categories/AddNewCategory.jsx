import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  addTicketingCategories,
  TicketingRootCategories,
} from "../../../../../Redux/Thunks/Admin/TicketingSystemThunks";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
import { yupResolver } from "@hookform/resolvers/yup";
import { TicketAddCategorySchema } from "../../../../../FormsValidations/Validations";

export default function AddNewCategory() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(TicketAddCategorySchema),
    defaultValues: {
      ParentId: "",
      Category: "",
      Status: true,
    },
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const btnLoader = useSelector(
    (state) => state.apiStatus?.loading?.addCategory
  );
  const serverErrors = useSelector(
    (state) => state.apiStatus?.error?.addCategory
  );
  const rootCategories = useSelector(
    (state) => state?.ticketing?.rootCategories
  );

  useEffect(() => {
    dispatch(TicketingRootCategories());
  }, [dispatch]);

  useEffect(() => {
    if (serverErrors && typeof serverErrors === "object") {
      Object.entries(serverErrors).forEach(([field, message]) => {
        setError(field, { type: "manual", message });
      });
    }
  }, [serverErrors, setError]);

  const onSubmit = async (data) => {
    try {
      await dispatch(
        addTicketingCategories({ data, buttonKey: "addCategory" })
      ).unwrap();
      reset(); // Clear form after successful submission
      navigate("/admin/ticketing-system/categories");
    } catch (error) {
      // Errors are handled via serverErrors in useEffect
    }
  };

  return (
    <>
      <UseTitle formattedTitle="Add New | Categories | Ticketing System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          <div className="container-fluid">
            <div className="pg-title mt-3">
              <ul className="ps-0 d-flex align-items-center justify-content-between">
                <li>
                  <h4>Add Category</h4>
                </li>
                <li>
                  <Link
                    className="btn btn-danger btn-danger-new shadow btn-xs"
                    to="/admin/ticketing-system/categories"
                  >
                    Back to Categories
                  </Link>
                </li>
              </ul>
            </div>
            <div className="mt-1">
              <div className="card mt-3 mb-3">
                <div
                  className="card-body accordion accordion-flush p-0"
                  id="accordionFlushExample"
                >
                  <div className="accordion-item">
                    <div className="accordion-body">
                      <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="row gy-2">
                          <div className="col-xxl-4 col-md-6">
                            <div className="form-select-new">
                              <label
                                htmlFor="ParentId"
                                className="mb-0 form-label"
                              >
                                Parent Category{" "}
                                <span className="text-red-500">*</span>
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
                          </div>
                          <div className="col-xxl-4 col-md-6">
                            <div>
                              <label
                                htmlFor="Category"
                                className="mb-0 form-label"
                              >
                                Category <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="text"
                                id="Category"
                                maxLength={100}
                                className={`form-control form-control-sm ${
                                  errors.Category ? "is-invalid" : ""
                                }`}
                                {...register("Category")}
                              />
                              {errors.Category && (
                                <div className="invalid-feedback">
                                  {errors.Category.message}
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="col-xxl-4 col-md-6">
                            <div className="form-select-new">
                              <label
                                htmlFor="Status"
                                className="mb-0 form-label"
                              >
                                Select Status{" "}
                                <span className="text-red-500">*</span>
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
                          <div className="col-xxl-4 col-md-6">
                            <div className="mt-3">
                              <button
                                type="submit"
                                className="btn btn-primary btn-primary-new btn-sm fs-13 me-2"
                                disabled={btnLoader}
                              >
                                {btnLoader ? (
                                  <div className="flex items-center gap-2">
                                    <div
                                      className="spinner-border h-[15px] w-[15px] text-light"
                                      role="status"
                                    >
                                      <span className="sr-only">
                                        Loading...
                                      </span>
                                    </div>
                                    Create
                                  </div>
                                ) : (
                                  "Create"
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
