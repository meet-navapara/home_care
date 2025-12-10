import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";
import { useDispatch, useSelector } from "react-redux";
import { categoryDropdown } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import { SMSBlastFilterSchema } from "../../../../FormsValidations/Validations";

const Filter = ({ fetchSmsBlastData }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const CategoryDropdownData = useSelector(
    (state) => state?.notification?.category_Dropdown
  );
  const categoryLoading = useSelector(
    (state) => state?.notification?.loading?.categoryDropdown
  );
  const error = useSelector((state) => state?.notification?.error);

  const categoryOptions = CategoryDropdownData?.map((item) => ({
    value: item.Id,
    label: item.Category,
  }));

  const formValues = new URLSearchParams(location.search);

  // Initialize React Hook Form
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    setError,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      BlastId: formValues.get("BlastId") || "",
      CategoryId: formValues.get("CategoryId") || "",
      BlastName: formValues.get("BlastName") || "",
      BlastMessage: formValues.get("BlastMessage") || "",
      StartDate: formValues.get("StartDate") || "",
      EndDate: formValues.get("EndDate") || "",
    },
    resolver: yupResolver(SMSBlastFilterSchema),
  });

  const startDate = watch("StartDate");
  const endDate = watch("EndDate");
  console.log(startDate, endDate);

  // Handle form submission
  const onSubmit = (data) => {
    if (Object.keys(errors).length > 0) {
      return;
    }
    const params = new URLSearchParams(location.search);
    if (data.BlastId) params.set("BlastId", data.BlastId);
    else params.delete("BlastId");
    if (data.BlastName) params.set("BlastName", data.BlastName);
    else params.delete("BlastName");
    if (data.BlastMessage) params.set("BlastMessage", data.BlastMessage);
    else params.delete("BlastMessage");
    if (data.CategoryId) params.set("CategoryId", data.CategoryId);
    else params.delete("CategoryId");
    if (data.StartDate && data.EndDate) {
      params.set("StartDate", data.StartDate);
      params.set("EndDate", data.EndDate);
    } else {
      params.delete("StartDate");
      params.delete("EndDate");
    }
    params.set("Page", 1);
    navigate(`?${params.toString()}`);
    fetchSmsBlastData(data);
  };

  // Handle reset
  const handleReset = () => {
    reset({
      BlastId: "",
      CategoryId: "",
      BlastName: "",
      BlastMessage: "",
      StartDate: "",
      EndDate: "",
    });
    navigate(location.pathname);
    fetchSmsBlastData({
      BlastId: "",
      CategoryId: "",
      BlastName: "",
      BlastMessage: "",
      StartDate: "",
      EndDate: "",
    });
  };

  // Check if any filter is applied
  const isFilterApplied =
    formValues.get("BlastName")?.trim() ||
    formValues.get("BlastMessage")?.trim() ||
    formValues.get("CategoryId") ||
    (formValues.get("StartDate") && formValues.get("EndDate"));

  // Load category dropdown on mount if empty
  const loadCategoryDropdown = async () => {
    if (!CategoryDropdownData || CategoryDropdownData.length === 0) {
      await dispatch(categoryDropdown());
    }
  };

  // Handle server-side errors
  useEffect(() => {
    if (error) {
      if (typeof error === "object") {
        Object.entries(error).forEach(([field, message]) => {
          setError(field, { type: "manual", message });
        });
      }
    }
  }, [error, setError]);

  return (
    <div
      className="card-body relative z-10 accordion accordion-flush sm-pad p-0 filter-block-list"
      id="accordionFlushExample"
    >
      <div className="accordion-item">
        <div className="accordion-header" id="flush-heading1">
          <button
            className={`accordion-button ${
              isFilterApplied ? "" : "collapsed"
            } pading-filter-heading border`}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#flush-collapse1"
            aria-expanded={isFilterApplied}
            aria-controls="flush-collapse1"
          >
            <h5 className="mb-0">Filter</h5>
          </button>
        </div>
        <div
          id="flush-collapse1"
          className={`accordion-collapse visible collapse ${
            isFilterApplied ? "show" : ""
          }`}
          aria-labelledby="flush-heading1"
          data-bs-parent="#accordionFlushExample"
        >
          <div className="accordion-body digital-card-row">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="row gy-1">
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label htmlFor="blastId">Blast Id</label>
                  <input
                    {...register("BlastId")}
                    className={`form-control form-control-sm w-100 ${
                      errors.BlastId ? "is-invalid" : ""
                    }`}
                    id="blastId"
                    type="text"
                  />
                  {errors.BlastId && (
                    <div className="invalid-feedback">
                      {errors.BlastId.message}
                    </div>
                  )}
                </div>
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label htmlFor="categoryId">Category</label>
                  <Select
                    options={categoryOptions}
                    classNamePrefix="react-select"
                    value={
                      categoryOptions?.find(
                        (opt) => opt.value === watch("CategoryId")
                      ) || null
                    }
                    onChange={(option) =>
                      setValue("CategoryId", option ? option.value : "", {
                        shouldValidate: true,
                      })
                    }
                    onMenuOpen={loadCategoryDropdown}
                    placeholder="Select Category"
                    isSearchable
                    isClearable
                    isLoading={categoryLoading}
                    menuPortalTarget={document.body}
                    styles={{
                      menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                    }}
                  />
                  {errors.CategoryId && (
                    <div className="invalid-feedback block">
                      {errors.CategoryId.message}
                    </div>
                  )}
                </div>
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label htmlFor="blastName">Blast Name</label>
                  <input
                    {...register("BlastName")}
                    className={`form-control form-control-sm w-100 ${
                      errors.BlastName ? "is-invalid" : ""
                    }`}
                    id="blastName"
                    type="text"
                  />
                  {errors.BlastName && (
                    <div className="invalid-feedback block">
                      {errors.BlastName.message}
                    </div>
                  )}
                </div>

                <div className="col-xl-2 col-sm-6 mb-1">
                  <label htmlFor="blastMessage">Blast Message</label>
                  <input
                    {...register("BlastMessage")}
                    className={`form-control form-control-sm w-100 ${
                      errors.BlastMessage ? "is-invalid" : ""
                    }`}
                    id="blastMessage"
                    type="text"
                  />
                  {errors.BlastMessage && (
                    <div className="invalid-feedback block">
                      {errors.BlastMessage.message}
                    </div>
                  )}
                </div>
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label className="form-label mb-0">Create Date</label>
                  <DateRangePicker
                    onChange={({ startDate, endDate }) => {
                      setValue("StartDate", startDate || "", {
                        shouldValidate: true,
                      });
                      setValue("EndDate", endDate || "", {
                        shouldValidate: true,
                      });
                    }}
                    startDate={startDate || ""}
                    endDate={endDate || ""}
                    selectsRange
                    className="form-control w-full form-control-sm"
                    dateFormat="MM/dd/yyyy"
                    isClearable={true}
                  />
                  {errors.EndDate && (
                    <div className="invalid-feedback block">
                      {errors.EndDate.message}
                    </div>
                  )}
                </div>
                <div className="col-xl-2 col-sm-6">
                  <div className="pt-18">
                    <button
                      type="submit"
                      className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                    >
                      Filter
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm fs-13 btn-danger btn-danger-new"
                      onClick={handleReset}
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;
