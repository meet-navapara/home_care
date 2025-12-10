import { useState } from "react";
import CustomMultiSelect from "../../../HomeCareSystem/Components/AgencyMaintenance/EditAgency/CustomMultiSelect/CustomMultiSelect";
import { Link, useSearchParams } from "react-router-dom";

export default function AdvanceFilter() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    Language: searchParams.get("Language") || [],
    Days: searchParams.get("Days") || [],
    Address: "",
    ZipCode: "",
    Radius: "",
    StartTime: "",
    EndTime: "",
    EmploymentType: "",
    Gender: "",
    Status: "",
    NoScheduledShifts: false,
    ShiftEnding: false,
  });

  const [openFilter, setOpenFilter] = useState(false);
  const [openAdvance, setOpenAdvance] = useState(false);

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

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleMultiSelectChange = (selected, field) => {
    setFilters((prev) => ({
      ...prev,
      [field]: selected,
    }));
  };

  return (
    <div className="col-12 mt-2 relative z-[1]">
        
      <div className="card mb-3">
        <div className="card-body p-0 digital-card-body">
          <div className="border-b">
            <div className={` `}>
              <div className=" digital-card-row px-4 py-2">
                <form>
                  <div className="row items-center mapFilterRow">
                    <div className="col-sm-4 col-md-4">
                      <label htmlFor="address" className="form-label mb-0">
                        Address
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        id="address"
                        placeholder="Enter Address"
                        name="Address"
                        value={filters.Address}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col my-2">
                      <label htmlFor="zipcode" className="form-label mb-0">
                        Zip Code
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        id="zipcode"
                        placeholder="Zip Code"
                        name="ZipCode"
                        value={filters.ZipCode}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col my-2">
                      <label htmlFor="radius" className="form-label mb-0">
                        Radius
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        id="radius"
                        placeholder="Miles"
                        name="Radius"
                        value={filters.Radius}
                        onChange={handleInput}
                      />
                    </div>
                    <div className="col my-2 relative overflow-visible">
                      <label htmlFor="pools" className="form-label mb-0">
                        Pools
                      </label>
                      <select
                        className="form-select form-select-sm"
                        id="pools"
                        name="Pools"
                        value={filters.Pools}
                        onChange={handleInput}
                      >
                        <option value="">Select</option>
                        <option value="less_than_24">
                          Actual &lt; 24 Hours
                        </option>
                        <option value="new_hired">
                          Last Day &gt; 7 Days
                        </option>
                        <option value="live_in">
                          Never Worked
                        </option>
                        <option value="live_in">
                          Scheduled &gt; 24 Hours for Next Week
                        </option>
                        <option value="live_in">
                          Shift Ends Soon
                        </option>
                        <option value="live_in">
                          Shift Ended 15/30 Minutes Ago
                        </option>
                      </select>
                    </div>

                    <div className="col mb-2 gap-2 flex col-md-auto mt-0 align-self-end ps-0 pe-3">
                      <button
                        type="submit"
                        className="btn btn-primary btn-sm fs-13"
                      >
                        Filter
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm fs-13 btn-danger"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                  <div className="accordion" id="advanceFiltersAccordion">
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="headingAdvance">
                        <button
                          className="accordion-button py-2 px-3 collapsed"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#collapseAdvance"
                          aria-expanded="false"
                          aria-controls="collapseAdvance"
                        >
                          Advance Filters
                        </button>
                      </h2>
                      <div
                        id="collapseAdvance"
                        className="accordion-collapse visible collapse"
                        aria-labelledby="headingAdvance"
                        data-bs-parent="#advanceFiltersAccordion"
                      >
                        <div className="accordion-body">
                          <div className="row g-3 items-center">
                            <div className="col-lg-2 col-md-4 my-2">
                              <label className="form-label mb-0">
                                Availability Days
                              </label>
                              <CustomMultiSelect
                                className="absolute z-[9999]"
                                options={daysOptions}
                                selectedValues={filters.Days}
                                onChange={(selected) =>
                                  handleMultiSelectChange(selected, "Days")
                                }
                                placeholder="Select Availability Days"
                              />
                            </div>
                            <div className="col-lg-2 col-md-4 my-2">
                              <label className="form-label mb-0">
                                Availability Start Time
                              </label>
                              <select
                                className="form-select form-select-sm"
                                name="StartTime"
                                value={filters.StartTime}
                                onChange={handleInput}
                              >
                                <option value="">--Select Time--</option>
                                {timeOptions.map((t) => (
                                  <option key={t} value={t}>
                                    {t}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="col-lg-2 col-md-4 my-2">
                              <label className="form-label mb-0">
                                Availability End Time
                              </label>
                              <select
                                className="form-select form-select-sm"
                                name="EndTime"
                                value={filters.EndTime}
                                onChange={handleInput}
                              >
                                <option value="">--Select Time--</option>
                                {timeOptions.map((t) => (
                                  <option key={t} value={t}>
                                    {t}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div className="col-lg-2 col-md-4 my-2">
                              <label className="form-label mb-0">
                                Employment Type
                              </label>
                              <select
                                className="form-select form-select-sm"
                                name="EmploymentType"
                                value={filters.EmploymentType}
                                onChange={handleInput}
                              >
                                <option value="">Select</option>
                                <option value="HHA">HHA</option>
                                <option value="PCA">PCA</option>
                                <option value="PA">PA</option>
                              </select>
                            </div>
                            <div className="col my-2">
                              <label className="form-label mb-0">Gender</label>
                              <select
                                className="form-select form-select-sm"
                                name="Gender"
                                value={filters.Gender}
                                onChange={handleInput}
                              >
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                              </select>
                            </div>
                            <div className="col-lg-2 col-md-4 my-2">
                              <label className="form-label mb-0">
                                Language
                              </label>
                              <CustomMultiSelect
                                options={languageOptions}
                                selectedValues={filters.Language}
                                onChange={(selected) =>
                                  handleMultiSelectChange(selected, "Language")
                                }
                                placeholder="Select Language"
                              />
                            </div>
                            <div className="col-lg-2 col-md-4 my-2">
                              <label className="form-label mb-0">Status</label>
                              <select
                                className="form-select form-select-sm"
                                name="Status"
                                value={filters.Status}
                                onChange={handleInput}
                              >
                                <option value="">Select</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                              </select>
                            </div>
                            <div className="col-lg-2 col-md-4 w-18">
                              <input
                                className="form-check-input me-2"
                                type="checkbox"
                                name="NoScheduledShifts"
                                checked={filters.NoScheduledShifts}
                                onChange={handleInput}
                                id="noScheduledShifts"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="noScheduledShifts"
                              >
                                No Scheduled Shifts
                              </label>
                            </div>
                            <div className="col-lg-3 col-md-3 w-18">
                              <input
                                className="form-check-input me-2"
                                type="checkbox"
                                name="ShiftEnding"
                                checked={filters.ShiftEnding}
                                onChange={handleInput}
                                id="shiftEnding"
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
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col mb-3 rounded justify-end col-lg-auto gap-2 flex col-md-auto mt-0 align-self-end px-3">
        <button
          data-bs-toggle="modal"
          data-bs-target="#caregiverData"
          className="btn-padding btn btn-sm btn-success-new btn-success"
        >
          Fill Specific Shift(s)
        </button>
        <button
          data-bs-toggle="modal"
          data-bs-target="#caregiverData"
          className=" btn-info btn-info-new  btn-padding btn btn-sm "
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
