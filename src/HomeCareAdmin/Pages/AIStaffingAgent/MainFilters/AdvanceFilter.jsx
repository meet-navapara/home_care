import { useEffect, useRef, useState } from "react";
import CustomMultiSelect from "../../../../HomeCareSystem/Components/AgencyMaintenance/EditAgency/CustomMultiSelect/CustomMultiSelect";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { AsyncPaginate } from "react-select-async-paginate";
import { GetEmploymentType } from "../../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { useDispatch } from "react-redux";
import { debounce } from "../../../../Utility/Debounce/Debounce";
import AddressAutocomplete from "./AddressAutocomplete";

const AdvanceFilterSchema = yup
  .object()
  .shape({
    Address: yup.string().nullable().default(""),
    ZipCode: yup.string().nullable().default(""),
    Radius: yup.string().nullable().default(""),
    Pools: yup.string().nullable().default(""),
    AvailabilityStartTime: yup.string().nullable().default(""),
    AvailabilityEndTime: yup.string().nullable().default(""),
    EmploymentType: yup.string().nullable().default(""),
    Gender: yup.string().nullable().default(""),
    Status: yup.string().nullable().default(""),
    NoScheduledShifts: yup.boolean().nullable().default(false),
    ShiftEnding: yup.boolean().nullable().default(false),
    Days: yup.array().of(yup.string()).nullable().default([]),
    Language: yup.array().of(yup.string()).nullable().default([]),
  })
  .test("address-or-zip-when-radius", "", function (values) {
    const { Address, ZipCode, Radius } = values || {};

    const hasAddress = !!(Address && Address.trim());
    const hasZip = !!(ZipCode && ZipCode.trim());
    const hasRadius = !!(Radius && Radius.trim());

    // 1️⃣ Radius ho → Address ya ZipCode me se koi ek required
    if (hasRadius && !hasAddress && !hasZip) {
      return this.createError({
        path: "Address", // starting point – message form ke top me dikhega
        message: "Address or Zip Code is required when Radius is provided.",
      });
    }

    // 2️⃣ Address ya Zip ho → Radius required
    if ((hasAddress || hasZip) && !hasRadius) {
      return this.createError({
        path: "Radius",
        message: "Radius is required when Address or Zip Code is provided.",
      });
    }

    // 3️⃣ All three empty → ask user to enter something
    if (!hasAddress && !hasZip && !hasRadius) {
      return this.createError({
        path: "Address",
        message: "Please enter Address, Zip Code, or Radius.",
      });
    }

    return true;
  });

export default function AdvanceFilter({
  getCaregiverList,
  setFilterData,
  filterData,
  setSearchParams,
  searchParams,
  fetchCards,
  showFillMasterWeek,
  setShowFillMasterWeek,
  showFillSpecific,
  setShowFillSpecific,
}) {
  const languageOptions = [
    { value: "English", label: "English" },
    { value: "Spanish", label: "Spanish" },
    { value: "French", label: "French" },
    { value: "German", label: "German" },
    { value: "Italian", label: "Italian" },
    { value: "Portuguese", label: "Portuguese" },
    { value: "Chinese", label: "Chinese" },
  ];

  const daysOptions = [
    { value: "Monday", label: "Monday" },
    { value: "Tuesday", label: "Tuesday" },
    { value: "Wednesday", label: "Wednesday" },
    { value: "Thursday", label: "Thursday" },
    { value: "Friday", label: "Friday" },
    { value: "Saturday", label: "Saturday" },
    { value: "Sunday", label: "Sunday" },
  ];

  const timeOptions = [
    "09:00 AM",
    "09:15 AM",
    "09:30 AM",
    "09:45 AM",
    "10:00 AM",
    "10:15 AM",
    "10:30 AM",
    "10:45 AM",
    "11:00 AM",
    "11:15 AM",
    "11:30 AM",
    "11:45 AM",
    "12:00 PM",
    "12:15 PM",
    "12:30 PM",
    "12:45 PM",
    "01:00 PM",
    "01:15 PM",
    "01:30 PM",
    "01:45 PM",
    "02:00 PM",
    "02:15 PM",
    "02:30 PM",
    "02:45 PM",
    "03:00 PM",
    "03:15 PM",
    "03:30 PM",
    "03:45 PM",
    "04:00 PM",
    "04:15 PM",
    "04:30 PM",
    "04:45 PM",
    "05:00 PM",
  ];

  const addressInputRef = useRef(null);
  const autocompleteRef = useRef(null);
  const dispatch = useDispatch();
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  console.log("filterData", filterData);
  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(AdvanceFilterSchema),
    defaultValues: {
      Address: filterData.Address || "",
      ZipCode: filterData.ZipCode || "",
      Radius: filterData.Radius || "",
      Pools: filterData.Pools || "",
      AvailabilityStartTime: filterData.AvailabilityStartTime || "",
      AvailabilityEndTime: filterData.AvailabilityEndTime || "",
      Latitude: filterData.Latitude || "",
      Longitude: filterData.Longitude || "",
      EmploymentType: filterData.EmploymentType || "",
      Gender: filterData.Gender || "",
      Status: filterData.Status || "",
      NoScheduledShifts: Boolean(filterData.NoScheduledShifts) || false,
      ShiftEnding: Boolean(filterData.ShiftEnding) || false,
      Days: filterData.Days || [],
      Language: filterData.Language || [],
    },
  });

  const watchAddress = watch("Address");
  const watchZip = watch("ZipCode");
  const watchRadius = watch("Radius");
  const availabilityDisabled = watch("NoScheduledShifts");
  const disableZipRadius = !!(watchAddress && watchAddress.trim());
  const disableAddress = !!(watchZip && watchZip.trim());

  useEffect(() => {
    if (!watchAddress || !watchAddress.trim()) return;
    setValue("ZipCode", "");
    setFilterData((prev) => ({
      ...prev,
      ZipCode: "",
    }));
  }, [watchAddress, setValue, setFilterData]);

  // useEffect(() => {
  //   const hasZipOrRadius =
  //     (watchZip && watchZip.trim()) || (watchRadius && watchRadius.trim());
  //   if (!hasZipOrRadius) return;

  //   setValue("Address", "");
  //   setFilterData((prev) => ({
  //     ...prev,
  //     Address: "",
  //   }));
  //   if (addressInputRef.current) {
  //     addressInputRef.current.value = "";
  //   }
  // }, [watchZip, watchRadius, setValue, setFilterData]);

  useEffect(() => {
    if (!availabilityDisabled) return;
    setValue("Days", []);
    setValue("AvailabilityStartTime", "");
    setValue("AvailabilityEndTime", "");
  }, [availabilityDisabled, setValue]);

  const onSubmit = async (values) => {
    const newParams = {};

    console.log(values);

    Object.entries(values).forEach(([key, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        newParams[key] = value.join(",");
      } else if (typeof value === "string" && value.trim() !== "") {
        newParams[key] = value.trim();
      } else if (typeof value === "boolean" && value) {
        newParams[key] = value;
      }
    });
    if (filterData.Latitude && filterData.Longitude) {
      newParams.Latitude = filterData.Latitude;
      newParams.Longitude = filterData.Longitude;
    }
    newParams.Page = 1;
    await setSearchParams(newParams);
    setFilterData((prev) => ({
      ...prev,
      ...values,
    }));
    getCaregiverList(newParams);
    fetchCards(newParams);
  };

  const handleReset = () => {
    const keysToRemove = [
      "Language",
      "Days",
      "Address",
      "ZipCode",
      "Radius",
      "Pools",
      "AvailabilityStartTime",
      "AvailabilityEndTime",
      "EmploymentType",
      "Gender",
      "Status",
      "NoScheduledShifts",
      "ShiftEnding",
      "Page",
      "Latitude",
      "Longitude",
      "postal_code",
      "city",
      "state",
    ];
    setSearchParams((prevParams) => {
      const params = new URLSearchParams(prevParams);
      keysToRemove.forEach((key) => params.delete(key));
      return Object.fromEntries(params.entries());
    });

    setFilterData((prev) => {
      const updated = { ...prev };
      keysToRemove.forEach((key) => delete updated[key]);
      updated.Page = 1;
      updated.NoScheduledShifts = false;
      updated.ShiftEnding = false;
      getCaregiverList(updated);
      fetchCards(updated);
      return updated;
    });

    reset({
      Address: "",
      ZipCode: "",
      Radius: "",
      Pools: "",
      AvailabilityStartTime: "",
      AvailabilityEndTime: "",
      EmploymentType: "",
      Gender: "",
      Status: "",
      NoScheduledShifts: false,
      ShiftEnding: false,
      Days: [],
      Language: [],
    });

    if (addressInputRef.current) addressInputRef.current.value = "";
    setIsAccordionOpen(false);
  };

  const topFieldsPresent =
    Boolean(watchAddress) ||
    Boolean(watchZip) ||
    Boolean(watchRadius) ||
    Boolean(watch("Pools"));
  const advanceFieldsPresent =
    Boolean(searchParams.get("AvailabilityStartTime")) ||
    Boolean(searchParams.get("AvailabilityEndTime")) ||
    Boolean(searchParams.get("EmploymentType")) ||
    Boolean(searchParams.get("Gender")) ||
    Boolean(searchParams.get("Status")) ||
    Boolean(searchParams.get("NoScheduledShifts")) ||
    Boolean(searchParams.get("ShiftEnding")) ||
    Boolean(searchParams.get("Days")) ||
    Boolean(searchParams.get("Language"));

  useEffect(() => {
    setIsAccordionOpen(topFieldsPresent && advanceFieldsPresent);
  }, [topFieldsPresent, advanceFieldsPresent]);

  const fetchEmploymentTypeOptions = debounce(
    async (inputValue, loadedOptions, { page = 1 } = {}) => {
      try {
        const data = await dispatch(
          GetEmploymentType({ searchTerm: inputValue, page })
        ).unwrap();
        const pageOptions = (data.data || []).map((row) => ({
          value: row.EmploymentType,
          label: row.EmploymentType,
        }));
        const existingValues = new Set(
          (loadedOptions || []).map((o) => o.value)
        );
        const newOptions = pageOptions.filter(
          (opt) => !existingValues.has(opt.value)
        );
        return {
          options: newOptions,
          hasMore: page < (data.totalPages || 1),
          additional: { page: page + 1 },
        };
      } catch (error) {
        console.error("fetchEmploymentTypeOptions error:", error);
        return {
          options: [],
          hasMore: false,
          additional: { page },
        };
      }
    },
    500
  );

  return (
    <div className="col-12 mt-2 relative z-[1]">
      <div className="card mb-3">
        <div className="card-body p-0 digital-card-body">
          <div className="border-b">
            <div className="digital-card-row px-4 py-2">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row items-center mapFilterRow">
                  {/* Address */}
                  <div className="col-sm-4 my-2 col-md-4">
                    <label htmlFor="address" className="form-label mb-0">
                      Address
                      {!disableAddress && (
                        <span className="text-danger ms-1">*</span>
                      )}
                    </label>
                    <AddressAutocomplete
                      register={register}
                      errors={errors}
                      disableAddress={disableAddress}
                      setFilterData={setFilterData}
                      setValue={setValue}
                    />
                    {errors.Address && (
                      <div className="invalid-feedback">
                        {errors.Address.message}
                      </div>
                    )}
                  </div>

                  <div className="col max-w-[50px] mt-4">OR</div>

                  {/* Zip Code */}
                  <div className="col my-2">
                    <label htmlFor="zipcode" className="form-label mb-0">
                      Zip Code
                      {!disableZipRadius && (
                        <span className="text-danger ms-1">*</span>
                      )}
                    </label>
                    <input
                      type="text"
                      id="zipcode"
                      placeholder="Zip Code"
                      className={`form-control form-control-sm ${
                        errors.ZipCode ? "is-invalid" : ""
                      }`}
                      inputMode="numeric" // mobile keyboard numeric
                      maxLength={10}
                      disabled={disableZipRadius}
                      {...register("ZipCode")}
                      onInput={(e) => {
                        // sirf digits allow + max 10
                        e.target.value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10);
                      }}
                    />
                    {errors.ZipCode && (
                      <div className="invalid-feedback">
                        {errors.ZipCode.message}
                      </div>
                    )}
                  </div>

                  {/* Radius */}
                  <div className="col my-2">
                    <label htmlFor="radius" className="form-label mb-0">
                      Radius
                      <span className="text-danger ms-1">*</span>
                    </label>
                    <input
                      type="text"
                      id="radius"
                      placeholder="Miles"
                      className={`form-control form-control-sm ${
                        errors.Radius ? "is-invalid" : ""
                      }`}
                      {...register("Radius")}
                    />
                    {errors.Radius && (
                      <div className="invalid-feedback">
                        {errors.Radius.message}
                      </div>
                    )}
                  </div>

                  {/* Pools */}
                  <div className="col my-2 relative overflow-visible">
                    <label htmlFor="pools" className="form-label mb-0">
                      Pools
                    </label>
                    <select
                      id="pools"
                      className="form-select form-select-sm"
                      {...register("Pools")}
                    >
                      <option value="">Select</option>
                      <option value="Actual < 24 Hours">
                        Actual &lt; 24 Hours
                      </option>
                      <option value="Last Day > 7 Days">
                        Last Day &gt; 7 Days
                      </option>
                      <option value="Never Worked">Never Worked</option>
                      <option value="Scheduled < 24 Hours for Next Week">
                        Scheduled &gt; 24 Hours for Next Week
                      </option>
                      <option value="Shift Ends Soon">Shift Ends Soon</option>
                      <option value="Shift Ended 15/30 Minutes Ago">
                        Shift Ended 15/30 Minutes Ago
                      </option>
                    </select>
                  </div>

                  {/* Filter / Reset */}
                  <div
                    className={`col gap-2 flex col-md-auto mt-0 align-self-end ps-0 pe-3 ${
                      errors.ZipCode ||
                      errors.Radius ||
                      errors.Pools ||
                      errors.Address
                        ? "mb-[20px]"
                        : "mb-2"
                    }`}
                  >
                    <button
                      type="submit"
                      className="btn btn-primary btn-sm fs-13"
                    >
                      Filter
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm fs-13 btn-danger"
                      onClick={handleReset}
                    >
                      Reset
                    </button>
                  </div>
                </div>

                {/* Advance Filters accordion */}
                <div className="accordion" id="advanceFiltersAccordion">
                  <div className="accordion-item">
                    <h2 className="accordion-header" id="headingAdvance">
                      <button
                        className={`accordion-button py-2 px-3 ${
                          !topFieldsPresent
                            ? "disabled collapsed"
                            : isAccordionOpen
                            ? ""
                            : "collapsed"
                        }`}
                        type="button"
                        aria-expanded={isAccordionOpen}
                        aria-controls="collapseAdvance"
                        disabled={!topFieldsPresent}
                        onClick={() => {
                          if (!topFieldsPresent) return;
                          setIsAccordionOpen((s) => !s);
                        }}
                        style={
                          !topFieldsPresent
                            ? { pointerEvents: "none", opacity: 0.6 }
                            : {}
                        }
                      >
                        Advance Filters
                      </button>
                    </h2>
                    {console.log(topFieldsPresent, isAccordionOpen)}
                    <div
                      id="collapseAdvance"
                      className={`accordion-collapse collapse visible ${
                        topFieldsPresent && isAccordionOpen ? "show" : ""
                      }`}
                      aria-labelledby="headingAdvance"
                      data-bs-parent="#advanceFiltersAccordion"
                    >
                      <div className="accordion-body">
                        <div className="row g-3 items-center">
                          {/* Availability Days */}
                          <div className="col-lg-2 col-md-4 my-2">
                            <label className="form-label mb-0">
                              Availability Days
                            </label>
                            <Controller
                              control={control}
                              name="Days"
                              render={({ field }) => (
                                <CustomMultiSelect
                                  className="absolute z-[9999]"
                                  options={daysOptions}
                                  selectedValues={field.value || []}
                                  onChange={field.onChange}
                                  placeholder="Select Availability Days"
                                  disabled={availabilityDisabled}
                                />
                              )}
                            />
                          </div>

                          {/* Availability Start Time */}
                          <div className="col-lg-2 col-md-4 my-2">
                            <label className="form-label mb-0">
                              Availability Start Time
                            </label>
                            <select
                              className="form-select form-select-sm"
                              disabled={availabilityDisabled}
                              {...register("AvailabilityStartTime")}
                            >
                              <option value="">--Select Time--</option>
                              {timeOptions.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Availability End Time */}
                          <div className="col-lg-2 col-md-4 my-2">
                            <label className="form-label mb-0">
                              Availability End Time
                            </label>
                            <select
                              className="form-select form-select-sm"
                              disabled={availabilityDisabled}
                              {...register("AvailabilityEndTime")}
                            >
                              <option value="">--Select Time--</option>
                              {timeOptions.map((t) => (
                                <option key={t} value={t}>
                                  {t}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Employment Type */}
                          <div className="col-lg-2 col-md-4 my-2">
                            <label className="form-label mb-0">
                              Employment Type
                            </label>
                            <Controller
                              control={control}
                              name="EmploymentType"
                              render={({ field }) => (
                                <AsyncPaginate
                                  {...field}
                                  isClearable
                                  loadOptions={fetchEmploymentTypeOptions}
                                  additional={{ page: 1 }}
                                  value={
                                    field.value
                                      ? {
                                          value: field.value,
                                          label: field.value,
                                        }
                                      : null
                                  }
                                  onChange={(selected) => {
                                    // Update React Hook Form value
                                    field.onChange(
                                      selected ? selected.value : ""
                                    );

                                    // Update filterData
                                    setFilterData((prev) => ({
                                      ...prev,
                                      EmploymentType: selected
                                        ? selected.value
                                        : "",
                                      Page: 1,
                                    }));
                                  }}
                                />
                              )}
                            />
                          </div>

                          {/* Gender */}
                          <div className="col my-2">
                            <label className="form-label mb-0">Gender</label>
                            <select
                              className="form-select form-select-sm"
                              {...register("Gender")}
                            >
                              <option value="">Select</option>
                              <option value="Male">Male</option>
                              <option value="Female">Female</option>
                            </select>
                          </div>

                          {/* Language */}
                          <div className="col-lg-2 col-md-4 my-2">
                            <label className="form-label mb-0">Language</label>
                            <Controller
                              control={control}
                              name="Language"
                              render={({ field }) => (
                                <CustomMultiSelect
                                  options={languageOptions}
                                  selectedValues={field.value || []}
                                  onChange={field.onChange}
                                  placeholder="Select Language"
                                />
                              )}
                            />
                          </div>

                          {/* Status */}
                          <div className="col-lg-2 col-md-4 my-2">
                            <label className="form-label mb-0">Status</label>
                            <select
                              className="form-select form-select-sm"
                              {...register("Status")}
                            >
                              <option value="">Select</option>
                              <option value="Active">Active</option>
                              <option value="Inactive">Inactive</option>
                            </select>
                          </div>

                          {/* No Scheduled Shifts */}
                          <div className="col-lg-2 col-md-3 w-18 mb-2 mt-[30px]">
                            <div className="form-check">
                              <input
                                className="form-check-input me-2"
                                type="checkbox"
                                id="noScheduledShifts"
                                {...register("NoScheduledShifts", {
                                  onChange: (e) => {
                                    const checked = e.target.checked;
                                    setValue("NoScheduledShifts", checked);
                                    if (checked) {
                                      setValue("ShiftEnding", false);
                                      setValue("Days", []);
                                      setValue("AvailabilityStartTime", "");
                                      setValue("AvailabilityEndTime", "");
                                    }
                                  },
                                })}
                              />
                              <label
                                className="form-check-label"
                                htmlFor="noScheduledShifts"
                              >
                                No Scheduled Shifts
                              </label>
                            </div>
                          </div>

                          {/* Shift Ending */}
                          <div className="col-lg-3 col-md-3 mb-2 mt-[30px]">
                            <div className="form-check">
                              <input
                                className="form-check-input me-2"
                                type="checkbox"
                                id="shiftEnding"
                                {...register("ShiftEnding", {
                                  onChange: (e) => {
                                    const checked = e.target.checked;
                                    setValue("ShiftEnding", checked);
                                    if (checked) {
                                      setValue("NoScheduledShifts", false);
                                    }
                                  },
                                })}
                              />
                              <label
                                className="form-check-label"
                                htmlFor="shiftEnding"
                              >
                                Caregivers whose shift is ending
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom buttons */}
      <div className="col mb-3 rounded justify-end col-lg-auto gap-2 flex col-md-auto mt-0 align-self-end px-3">
        <button
          // data-bs-toggle="modal"
          // data-bs-target="#caregiverData"
          className="btn-padding btn btn-sm btn-success-new btn-success"
          onClick={() => setShowFillSpecific(true)}
        >
          Fill Specific Shift(s)
        </button>
        <button
          // data-bs-toggle="modal"
          // data-bs-target="#FillMasterWeek"
          className=" btn-info btn-info-new  btn-padding btn btn-sm "
          onClick={() => setShowFillMasterWeek(true)}
        >
          Fill Master Week
        </button>
        <button
          type="button"
          data-bs-toggle="modal"
          data-bs-target="#hhaLookupModal"
          className="btn-info btn-primary-new  btn-padding btn btn-sm"
        >
          HHA Lookup
        </button>
      </div>
    </div>
  );
}
