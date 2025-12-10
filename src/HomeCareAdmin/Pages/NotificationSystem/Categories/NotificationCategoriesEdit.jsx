import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CategoriesEdit, CategoriesListing } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { useForm } from "react-hook-form";
import { clearError } from "../../../../Redux/Slices/ApiStatusSlice";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

export default function NotificationCategoriesEdit({ editData ,fetchCategories }) {
  const schema = yup.object().shape({
    CategoryName: yup.string().required("Category Name is required"),
    Status: yup.boolean().required("Status is required"),
  });

  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    CategoryName: "",
    Status: true,
  });

  const listingData = useSelector(
    (state) => state?.notification?.Categories_Listing?.data || []
  );
  const selectedCategory = listingData.find((item) => item.Id === editData);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      CategoryName: "",
      Status: true,
    },
  });

  useEffect(() => {
    if (selectedCategory) {
      setValue("CategoryName", selectedCategory.Category || "");
      setValue("Status", selectedCategory.Status ?? true);
      setFormData({
        CategoryName: selectedCategory.Category || "",
        Status: selectedCategory.Status ?? true,
      });
    }
  }, [selectedCategory, setValue]);

  const onSubmit = async (data) => {
    const payload = {
      CategoryName: data.CategoryName,
      Status: data.Status,
    };
    const buttonKey = "update-category"; 

    try {
      await dispatch(CategoriesEdit({ id: editData, data: payload , buttonKey })).unwrap();
     fetchCategories();
      document.getElementById("UpdateBtn-close")?.click();
    } catch (err) {
      console.error("Edit category failed:", err);
    }
  };

  const handleClose = () => {
    reset();
    dispatch(clearError());
  };

  const btnLoader = useSelector(
    (state) => state.apiStatus.loading["update-category"]
  );

  return (
    <div>
      <div
        className="modal fade zoomIn chatbox-modal"
        id="editNotificationCategories"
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
                Edit Categories
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="UpdateBtn-close"
                aria-label="Close"
              />
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="modal-body p-3">
                <div className="row">
                  <div className="col-lg-6 mb-3">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Category<span className="text-red-500">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        autoComplete="off"
                        maxLength={100}
                        type="text"
                        className={`form-control form-control-sm w-100 w-100 ${
                          errors.CategoryName ? "is-invalid" : ""
                        }`}
                        {...register("CategoryName")}
                        id="inlineFormInputGroupUsername"
                        value={formData.CategoryName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            CategoryName: e.target.value,
                          })
                        }
                      />
                      {errors.CategoryName && (
                        <div className="invalid-feedback">
                          {errors.CategoryName.message}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="col-lg-6 mb-3">
                    <label htmlFor="status" className="mb-0 form-label">
                      Select Status
                    </label>
                    <select
                      className={`form-select form-select-sm w-100 ${
                        errors.Status ? "is-invalid" : ""
                      }`}
                      {...register("Status")}
                      value={formData.Status}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          Status: e.target.value === "true",
                        })
                      }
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
              <div className="modal-footer m-0 bg-light">
                <div className="hstack gap-2 justify-content-end mt-3">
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
                    className="btn btn-primary btn-primary-new btn-padding"
                    id="addNewFolder"
                    disabled={btnLoader}
                  >
                    {btnLoader ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-1"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Updating...
                      </>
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
