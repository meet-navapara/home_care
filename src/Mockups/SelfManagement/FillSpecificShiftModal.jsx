import React, { useState } from 'react'
import caregiverList from "./MapView/CaregiverList.json";
import { useSearchParams } from 'react-router-dom';
import CustomMultiSelect from '../../HomeCareSystem/Components/AgencyMaintenance/EditAgency/CustomMultiSelect/CustomMultiSelect';

export default function FillSpecificShiftModal() {
      const [searchParams] = useSearchParams();
      const [showAdvanceFilters, setShowAdvanceFilters] = useState(false);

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
   <div
        className="modal fade"
        id="caregiverData"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
        tabIndex={-1}
        aria-labelledby="staticBackdropLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg w-max-75">
          <div className="modal-content">
            <div className="modal-header p-2 pe-3 bg-light">
              <h5 className="modal-title text-white" id="staticBackdropLabel">
                John Smith
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>
            <div className="modal-body pt-2">
              <div className="row">
                <div className="col-12">
                  <div className="row items-center">
                    <div className="col-lg-auto col-md-6 mb-2 mt-2">
                      <label htmlFor="Coordinator" className="form-label mb-0 ">
                        Coordinator
                      </label>
                      <select
                        className="form-select"
                        aria-label="Default select example"
                      >
                        <option selected>Select</option>
                        <option value={1}>Coordinator 1</option>
                        <option value={1}>Coordinator 2</option>
                        <option value={1}>Coordinator 3</option>
                      </select>
                    </div>
                    <div className="col-lg-auto col-md-6 mb-2 mt-2">
                      <label htmlFor className="form-label mb-0 ">
                        Patient
                      </label>
                      <select
                        className="form-select"
                        aria-label="Default select example"
                      >
                        <option selected>Select</option>
                        <option value={1}>
                          ALBERTHA THORP (609999 - 11412 - Sat Sun Fri)
                        </option>
                        <option value={1}>
                          John Smith (529999 - 11412 - Sat Sun Fri)
                        </option>
                      </select>
                    </div>
                    <div className="col-lg-auto col-md-6 mb-2 mt-2">
                      <label htmlFor className="form-label mb-0 ">
                        Week
                      </label>
                      <input
                        className="form-control"
                        type="text"
                        name="daterange"
                        defaultValue="01/01/2018 - 01/15/2018"
                      />
                    </div>
                    <div className="col-lg-auto col-md-6 mb-2 mt-2">
                      <label
                        htmlFor
                        className="form-label flex mt-3 items-center gap-2 mb-0 "
                      >
                        <input
                          className="form-check-input m-0"
                          type="checkbox"
                          name="daterange"
                          defaultValue="01/01/2018 - 01/15/2018"
                        />
                        Open Shifts
                      </label>
                    </div>
                    <div className="col-lg-auto col-md-6 mb-2 mt-2">
                     <label
  onClick={() => setShowAdvanceFilters(!showAdvanceFilters)}
  className="form-label text-decoration-underline cursor-pointer text-blue-600 flex mt-3 items-center gap-2 mb-0"
>
  Advance Filter
</label>

                    </div>
                    <div className="col-12 my-2">
                      <div className="card mb-0">
                        <div className="card-header caregiveravailabeheader">
                          <h4>Schedule Details</h4>
                        </div>
                        <div className="card-body p-2">
                          <div className="table-responsive tableHomecareList">
                            <table className="table table-striped align-middle mb-0">
                              <tbody>
                                <tr>
                                  {[
                                    {
                                      day: "Sat 08/02/2025",
                                      status: "Open Shift",
                                      checked: true,
                                    },
                                    {
                                      day: "Sun 08/03/2025",
                                      status: "Open Shift",
                                      checked: true,
                                    },
                                    {
                                      day: "Mon 08/04/2025",
                                      time: "01:30-05:30",
                                      caregiver: "VIDA MIRJAH",
                                    },
                                    {
                                      day: "Tue 08/05/2025",
                                      time: "01:30-05:30",
                                      caregiver: "VIDA MIRJAH",
                                    },
                                    {
                                      day: "Wed 08/06/2025",
                                      time: "01:30-05:30",
                                      caregiver: "VIDA MIRJAH",
                                    },
                                    {
                                      day: "Thu 08/07/2025",
                                      time: "01:30-05:30",
                                      caregiver: "VIDA MIRJAH",
                                    },
                                    {
                                      day: "Fri 08/08/2025",
                                      status: "Open Shift",
                                    },
                                  ].map((item, index) => (
                                    <td key={index} className="py-2">
                                      <label className="fw-semibold ScheduleLabel d-flex flex-column">
                                        <input
                                          type="checkbox"
                                          defaultChecked={item.checked || false}
                                        />
                                        <div className="mt-2">{item.day}</div>
                                        {item.time && (
                                          <div className="text-muted small">
                                            {item.time}
                                          </div>
                                        )}
                                        {item.caregiver && (
                                          <div className="text-muted small">
                                            {item.caregiver}
                                          </div>
                                        )}
                                        {item.status && (
                                          <span className={` mt-1`}>
                                            {item.status}
                                          </span>
                                        )}
                                      </label>
                                    </td>
                                  ))}
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    {showAdvanceFilters && (
                    <div className='col-12 my-3'>
 
   <div className='container-fluid bg-white  shadow'>

                    <div className="row g-3  items-center">
                      <h3 className="bg-light p-2 rounded-lg text-lg m-0">Advance Filters</h3>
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
                    )}
                    <div id="markerlist">
                    <h3 className="bg-light p-2 rounded-lg text-lg">Caregiver List</h3>
                    <div className='table-responsive h-[50vh] overflow-y-scroll'>

                      <table className="table table-bordered table-striped table-hover ">
                        <thead className="table-light">
                          <tr>
                            <th>Code</th>
                            <th>Name</th>
                            <th>ZIP</th>
                            <th>Mobile</th>
                            <th>Distance</th>
                            <th>Phone</th>
                            <th>Gender</th>
                            <th>Language</th>
                            <th>Employ. Type</th>
                          </tr>
                        </thead>
                        <tbody>
                          {caregiverList?.photos?.map((item, index) => (
                            <tr key={index}>
                              <td className="p-1 text-[12px]">{item.code}</td>
                              <td className="p-1 text-[12px]">
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: item.photo_title,
                                  }}
                                  className="w-full max-w-full flex flex-col whitespace-pre"
                                />
                              </td>
                              <td className="px-1 text-[12px]">{item.zip}</td>
                              <td className="px-1 text-[12px] text-nowrap">
                                {item.mobile}
                              </td>
                              <td className="px-1 text-[12px] text-nowrap">
                                {item.Distance}
                              </td>
                              <td className="text-[12px] text-nowrap px-1">
                                {item.phone}
                              </td>
                              <td className="text-[12px] px-1">
                                {item.gender}
                              </td>
                              <td className="text-[12px] px-1">
                                {item.language}
                              </td>
                              <td className="text-[12px] px-1">
                                {item.employement_type}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer bg-light py-1">
              <button type="button" className="btn btn-info py-1">
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
  )
}
