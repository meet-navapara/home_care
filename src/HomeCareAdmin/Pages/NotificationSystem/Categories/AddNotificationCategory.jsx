import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import {
  CategoriesListing,
  PostCategories,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object().shape({
  CategoryName: yup
    .string()
    .required("Category Name is required")
    .max(100, "Maximum 100 characters allowed"),
  Status: yup.boolean().required("Status is required"),
});

export default function AddNotificationCategory() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      CategoryName: "",
      Status: true,
    },
  });

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading["add-category"]
  );

  const onSubmit = (formData) => {
    const payload = {
      CategoryName: formData.CategoryName,
      Status: formData.Status,
    };

    dispatch(PostCategories({ data: payload, buttonKey: "add-category" }))
      .unwrap()
      .then(() => {
        navigate("/admin/notification-system/category");
      });
  };

  return (
    <>
      <UseTitle formattedTitle="Add New | Categories | Ticketing System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          <div className="container-fluid">
            <div className="pg-title mt-3">
              <ul className="ps-0">
                <li>
                  <h4>Add Category</h4>
                </li>
                <li>
                  <div className="mt-sm-0 align-items-center text-right">
                    <Link
                      className="btn btn-danger btn-danger-new shadow btn-xs"
                      to="/admin/notification-system/category"
                    >
                      Back to Categories
                    </Link>
                  </div>
                </li>
                <div className="clear-both" />
              </ul>
            </div>
            <div className="mt-1">
              <div className="card mt-3 mb-3">
                <div
                  className="card-body accordion accordion-flush p-0"
                  id="accordionFlushExample"
                >
                  <div className="accordion-item">
                    <div>
                      <div className="accordion-body">
                        <form onSubmit={handleSubmit(onSubmit)}>
                          <div className="row gy-2">
                            <div className="col-xxl-4 col-md-6">
                              <div>
                                <label
                                  htmlFor="title"
                                  className="mb-0 form-label"
                                >
                                  Category
                                  <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="text"
                                  className={`form-control form-control-sm w-100 ${
                                    errors.CategoryName ? "is-invalid" : ""
                                  }`}
                                  id="CategoryName"
                                  {...register("CategoryName")}
                                  maxLength={100}
                                />
                                {errors.CategoryName && (
                                  <div className="invalid-feedback">
                                    {errors.CategoryName.message}
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="col-xxl-4 col-md-6">
                              <label
                                className="mb-0 form-label"
                                htmlFor="Status"
                              >
                                Select Status
                              </label>
                              <select
                                id="Status"
                                className={`form-select form-select-sm w-100 ${
                                  errors.Status ? "is-invalid" : ""
                                }`}
                                {...register("Status")}
                              >
                                <option value={true}>Active</option>
                                <option value={false}>Inactive</option>
                              </select>
                              {errors.Status && (
                                <div className="invalid-feedback">
                                  {errors.Status.message}
                                </div>
                              )}
                            </div>
                            <div className="col-xxl-4 col-md-6">
                              <div className="mt-3">
                                <button
                                  type="submit"
                                  className="btn btn-primary btn-primary-new btn-sm fs-13 me-2"
                                  disabled={btnLoader}
                                >
                                  {btnLoader ? (
                                    <>
                                      <span
                                        className="spinner-border spinner-border-sm me-1"
                                        role="status"
                                        aria-hidden="true"
                                      ></span>
                                      Creating...
                                    </>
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
      </div>
    </>
  );
}
