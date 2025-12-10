import React, { useState } from "react";
import CustomMultiSelect from "../../../../HomeCareSystem/Components/AgencyMaintenance/EditAgency/CustomMultiSelect/CustomMultiSelect";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";
import { useSearchParams } from "react-router-dom";

export default function ListView() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedRows, setSelectedRows] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const tableData = [
    {
      id: "row1",
      code: "OMA2Q582",
      lastName: "Doe",
      firstName: "William",
      address: "55 Clark St, Brooklyn",
      zip: "60601",
      distance: "10 Miles",
      phone: "123-456-7890",
      mobile: "16102347312",
      gender: "Male",
      language: "English",
      hireDate: "01/10/2025",
      reHireDate: "03/12/2025",
      lastWorked: "05/20/2025",
      employmentType: "Lorem ipsum dolor.",
      shiftEnds: "03/12/2025",
      scheduled: "05/20/2025",
    },
    {
      id: "row2",
      code: "OMA2Q582",
      lastName: "Doe",
      firstName: "William",
      address: "55 Clark St, Brooklyn",
      zip: "60601",
      distance: "10 Miles",
      phone: "123-456-7890",
      mobile: "16102347312",
      gender: "Male",
      language: "English",
      hireDate: "01/10/2025",
      reHireDate: "03/12/2025",
      lastWorked: "05/20/2025",
      employmentType: "Lorem ipsum dolor.",
      shiftEnds: "03/12/2025",
      scheduled: "05/20/2025",
    },
    {
      id: "row3",
      code: "OMA2Q582",
      lastName: "Doe",
      firstName: "William",
      address: "55 Clark St, Brooklyn",
      zip: "60601",
      distance: "10 Miles",
      phone: "123-456-7890",
      mobile: "16102347312",
      gender: "Male",
      language: "English",
      hireDate: "01/10/2025",
      reHireDate: "03/12/2025",
      lastWorked: "05/20/2025",
      employmentType: "Lorem ipsum dolor.",
      shiftEnds: "03/12/2025",
      scheduled: "05/20/2025",
    },
    {
      id: "row4",
      code: "OMA2Q582",
      lastName: "Doe",
      firstName: "William",
      address: "55 Clark St, Brooklyn",
      zip: "60601",
      distance: "10 Miles",
      phone: "123-456-7890",
      mobile: "16102347312",
      gender: "Male",
      language: "English",
      hireDate: "01/10/2025",
      reHireDate: "03/12/2025",
      lastWorked: "05/20/2025",
      employmentType: "Lorem ipsum dolor.",
      shiftEnds: "03/12/2025",
      scheduled: "05/20/2025",
    },
    {
      id: "row5",
      code: "OMA2Q582",
      lastName: "Doe",
      firstName: "William",
      address: "55 Clark St, Brooklyn",
      zip: "60601",
      distance: "10 Miles",
      phone: "123-456-7890",
      mobile: "16102347312",
      gender: "Male",
      language: "English",
      hireDate: "01/10/2025",
      reHireDate: "03/12/2025",
      lastWorked: "05/20/2025",
      employmentType: "Lorem ipsum dolor.",
      shiftEnds: "03/12/2025",
      scheduled: "05/20/2025",
    },
    {
      id: "row6",
      code: "OMA2Q582",
      lastName: "Doe",
      firstName: "William",
      address: "55 Clark St, Brooklyn",
      zip: "60601",
      distance: "10 Miles",
      phone: "123-456-7890",
      mobile: "16102347312",
      gender: "Male",
      language: "English",
      hireDate: "01/10/2025",
      reHireDate: "03/12/2025",
      lastWorked: "05/20/2025",
      employmentType: "Lorem ipsum dolor.",
      shiftEnds: "03/12/2025",
      scheduled: "05/20/2025",
    },
    {
      id: "row7",
      code: "OMA2Q582",
      lastName: "Doe",
      firstName: "William",
      address: "55 Clark St, Brooklyn",
      zip: "60601",
      distance: "10 Miles",
      phone: "123-456-7890",
      mobile: "16102347312",
      gender: "Male",
      language: "English",
      hireDate: "01/10/2025",
      reHireDate: "03/12/2025",
      lastWorked: "05/20/2025",
      employmentType: "Lorem ipsum dolor.",
      shiftEnds: "03/12/2025",
      scheduled: "05/20/2025",
    },
    {
      id: "row8",
      code: "OMA2Q582",
      lastName: "Doe",
      firstName: "William",
      address: "55 Clark St, Brooklyn",
      zip: "60601",
      distance: "10 Miles",
      phone: "123-456-7890",
      mobile: "16102347312",
      gender: "Male",
      language: "English",
      hireDate: "01/10/2025",
      reHireDate: "03/12/2025",
      lastWorked: "05/20/2025",
      employmentType: "Lorem ipsum dolor.",
      shiftEnds: "03/12/2025",
      scheduled: "05/20/2025",
    },
  ];

  const [filters, setFilters] = useState({
    Language: searchParams.get("Language") || "",
    HireStartDate: searchParams.get("HireStartDate") || "",
    HireEndDate: searchParams.get("HireEndDate") || "",
    ReHireStartDate: searchParams.get("HireEndDate") || "",
    ReHireEndDate: searchParams.get("HireEndDate") || "",
    ShiftEndsStartDate: searchParams.get("HireEndDate") || "",
    ShiftEndsEndDate: searchParams.get("HireEndDate") || "",
    LastWorkStartDate: searchParams.get("HireEndDate") || "",
    LastWorkEndDate: searchParams.get("HireEndDate") || "",
    ScheduledStartDate: searchParams.get("HireEndDate") || "",
    ScheduledEndDate: searchParams.get("HireEndDate") || "",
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
  const allIds = tableData.map((row) => row.id);

  const handleMultiSelectChange = (selected, field) => {
    setFilters((prev) => ({
      ...prev,
      [field]: selected,
    }));
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(allIds); // sab select ho jayenge
    } else {
      setSelectedRows([]); // sab deselect
    }
  };
  const handleRowSelect = (e, id) => {
    if (e.target.checked) {
      setSelectedRows((prev) => [...prev, id]);
    } else {
      setSelectedRows((prev) => prev.filter((rowId) => rowId !== id));
    }
  };

  return (
    <>
      <div
        className="tab-pane fade "
        id="pills-profile"
        role="tabpanel"
        aria-labelledby="pills-profile-tab"
        tabIndex={0}
      >
        <div className="row align-items-center relative z-1">
          <div className="col-xl-12">
            <div className="card mb-3 h-inherit   border">
              <div className="card-body  pt-2 pb-2">
                <div className="row checkbox-size d-flex align-items-center">
                  <div className="col-auto ms-auto">
                    <div className="d-flex align-items-center">
                      {" "}
                      <button
                        data-bs-toggle="modal"
                        data-bs-target="#sendMessage"
                        type="submit"
                        className="btn-padding btn btn-info btn-info-new py-1"
                      >
                        <i className="ri-send-plane-fill me-2 align-middle label-icon align-middle" />
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <hr className="mt-0 mb-0" />
              <div className="border rounded-md">
                {/* Accordion Header */}
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className={`flex items-center justify-between w-full px-4 py-2 text-left ${
                    isOpen ? "bg-gray-100" : ""
                  } focus:outline-none`}
                >
                  <span className="font-medium text-[15px]">Filter</span>
                  {/* Up/Down arrow */}
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Accordion Body */}

                <div
                  className={`transition-all   bg-white ${
                    isOpen ? "max-h-screen" : "max-h-0  overflow-hidden"
                  }`}
                >
                  <div className="p-3">
                    <div className="px-2 pb-2 pt-1">
                      <div className="row">
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Code
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            id="basiInput"
                            placeholder
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            First Name
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            id="basiInput"
                            placeholder
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Last Name
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            id="basiInput"
                            placeholder
                          />
                        </div>

                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Address
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            id="basiInput"
                            placeholder
                          />
                        </div>
                        <div className="col-xxl-1 col-md-6  px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Zip
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            id="basiInput"
                            placeholder
                          />
                        </div>
                        <div className="col-xxl-1 col-md-6  px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Distance
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            id="basiInput"
                            placeholder
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Phone
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            id="basiInput"
                            placeholder
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Mobile
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm"
                            id="basiInput"
                            placeholder
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label htmlFor className="form-label mb-0">
                            Gender
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>Male</option>
                            <option value={2}>Female</option>
                          </select>
                        </div>
                        <div className="col-xxl-2 mt-0 mb-2 px-2">
                          <label htmlFor className="form-label mb-0 pe-4">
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
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Hire Date
                          </label>
                          <DateRangePicker
                            onChange={({ startDate, endDate }) =>
                              setFilters({
                                ...filters,
                                HireStartDate: startDate,
                                HireEndDate: endDate,
                              })
                            }
                            startDate={filters.HireStartDate}
                            endDate={filters.HireEndDate}
                            selectsRange
                            className="form-control w-full form-control-sm"
                            dateFormat="MM/DD/YYYY"
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            ReHire Date
                          </label>
                          <DateRangePicker
                            onChange={({ startDate, endDate }) =>
                              setFilters({
                                ...filters,
                                ReHireStartDate: startDate,
                                ReHireEndDate: endDate,
                              })
                            }
                            startDate={filters.ReHireStartDate}
                            endDate={filters.ReHireEndDate}
                            selectsRange
                            className="form-control w-full form-control-sm"
                            dateFormat="MM/DD/YYYY"
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            LastWorked
                          </label>
                          <DateRangePicker
                            onChange={({ startDate, endDate }) =>
                              setFilters({
                                ...filters,
                                LastWorkStartDate: startDate,
                                LastWorkEndDate: endDate,
                              })
                            }
                            startDate={filters.LastWorkStartDate}
                            endDate={filters.LastWorkEndDate}
                            selectsRange
                            className="form-control w-full form-control-sm"
                            dateFormat="MM/DD/YYYY"
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label htmlFor className="form-label mb-0">
                            Employment Type
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>Lorem ipsum</option>
                            <option value={2}>Lorem ipsum</option>
                          </select>
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            ShiftEnds
                          </label>
                          <DateRangePicker
                            onChange={({ startDate, endDate }) =>
                              setFilters({
                                ...filters,
                                ShiftEndsStartDate: startDate,
                                ShiftEndsEndDate: endDate,
                              })
                            }
                            startDate={filters.ShiftEndsStartDate}
                            endDate={filters.ShiftEndsEndDate}
                            selectsRange
                            className="form-control w-full form-control-sm"
                            dateFormat="MM/DD/YYYY"
                          />
                        </div>
                        <div className="col-xxl-auto col-md-6 px-2 mt-0 mb-2">
                          <label
                            htmlFor="basiInput"
                            className="form-label mb-0"
                          >
                            Scheduled
                          </label>
                          <DateRangePicker
                            onChange={({ startDate, endDate }) =>
                              setFilters({
                                ...filters,
                                ScheduledStartDate: startDate,
                                ScheduledEndDate: endDate,
                              })
                            }
                            startDate={filters.ScheduledStartDate}
                            endDate={filters.ScheduledEndDate}
                            selectsRange
                            className="form-control w-full form-control-sm"
                            dateFormat="MM/DD/YYYY"
                          />
                        </div>
                        <div className="col-xxl-auto d-flex gap-2 align-items-center pt-2">
                          <button
                            type="submit"
                            className="btn btn-primary btn-sm fs-13"
                          >
                            Filter
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm fs-13"
                          >
                            Reset
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card mb-2 list-map-view h-inherit">
          <div className="card-body 0 p-2">
            <div className="table-responsive">
              <table className="table table-striped table-bordered table-responsive-sm table-sm">
                <thead className="table-light">
                  <tr className="bg-green">
                    <th rowSpan={2} className="text-start" scope="col">
                      <div className="col-lg-auto">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            defaultValue
                            id="selectall"
                            checked={selectedRows.length === allIds.length}
                            onChange={handleSelectAll}
                          />
                        </div>
                      </div>
                    </th>{" "}
                    <th valign="center" rowSpan={2} data-tooltip="Code">
                      Code
                    </th>
                    <th colSpan={2} className="text-center">
                      Name
                    </th>
                    <th rowSpan={2} width="14%" data-tooltip="Address">
                      Address
                    </th>
                    <th rowSpan={2} data-tooltip="Zip">
                      Zip
                    </th>
                    <th rowSpan={2} data-tooltip="Distance">
                      Distance
                    </th>
                    <th rowSpan={2} width="7%" data-tooltip="Phone">
                      Phone
                    </th>
                    <th rowSpan={2} data-tooltip="Mobile">
                      Mobile
                    </th>
                    <th rowSpan={2} data-tooltip="Gender">
                      Gender
                    </th>
                    <th rowSpan={2} data-tooltip="Language">
                      Language
                    </th>
                    <th colSpan={3} className="text-center">
                      Date
                    </th>
                    <th rowSpan={2} width="10%" data-tooltip="Employment Type ">
                      Employment Type
                    </th>
                    <th rowSpan={2} data-tooltip="ShiftEnds">
                      ShiftEnds
                    </th>
                    <th rowSpan={2} data-tooltip="Scheduled">
                      Scheduled
                    </th>
                    <th
                      rowSpan={2}
                      data-tooltip="Commands"
                      className="text-center width-action-block"
                    />
                  </tr>
                  <tr className="bg-green">
                    <th className="text-center" data-tooltip="Last Name">
                      Last
                    </th>
                    <th className="text-center" data-tooltip="First Name">
                      First
                    </th>
                    <th className="text-center" data-tooltip="Hire Date">
                      Hire
                    </th>
                    <th className="text-center" data-tooltip="ReHire Date">
                      ReHire
                    </th>
                    <th className="text-center" data-tooltip="LastDay Worked">
                      LastWorked
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((item) => (
                    <tr>
                      <td className="text-start">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="formCheck1"
                          checked={selectedRows.includes(item.id)}
                          onChange={(e) => handleRowSelect(e, item.id)}
                        />
                      </td>
                      <td>{item.code}</td>
                      <td>{item.lastName}</td>
                      <td>{item.firstName}</td>
                      <td>{item.address}</td>
                      <td>{item.zip} </td>
                      <td>{item.distance}</td>
                      <td>{item.phone}</td>
                      <td>{item.mobile}</td>
                      <td>{item.gender}</td>
                      <td>{item.language}</td>
                      <td>{item.hireDate}</td>
                      <td>{item.ReHireDate}</td>
                      <td>{item.lastWorked}</td>
                      <td>{item.employmentType}</td>
                      <td>{item.shiftEnds}</td>
                      <td>{item.scheduled}</td>
                      <td className="sm-btn text-end action-buttons ">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm btn-primary-new"
                          data-bs-toggle="modal"
                          data-bs-target="#sendMessage"
                          data-bs-placement="start"
                          title="Send Message"
                        >
                          <i className="ri-send-plane-fill label-icon align-middle text-white" />
                        </button>
                        <button
                          type="button"
                          className="btn btn-warning btn-warning-new btn-sm "
                          title="Log"
                          data-tooltip="Log"
                        >
                          <i className="ri-login-box-line label-icon text-white align-middle" />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {/* <tr>
                    <td className="text-start">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="formCheck1"
                      />
                    </td>
                    <td>OMA2Q582</td>
                    <td>Doe</td>
                    <td>William</td>
                    <td>55 Clark St, Brooklyn</td>
                    <td>60601 </td>
                    <td>10 Miles </td>
                    <td>123-456-7890</td>
                    <td>16102347312</td>
                    <td>Male</td>
                    <td>English</td>
                    <td>01/10/2025</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td>Lorem ipsum dolor.</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td className="sm-btn text-end action-buttons ">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-primary-new"
                        data-bs-toggle="modal"
                        data-bs-target="#sendMessage"
                        data-bs-placement="start"
                        title="Send Message"
                      >
                        <i className="ri-send-plane-fill label-icon align-middle text-white" />
                      </button>
                      <button
                        type="button"
                        className="btn btn-warning btn-warning-new btn-sm "
                        title="Log"
                        data-tooltip="Log"
                      >
                        <i className="ri-login-box-line label-icon text-white align-middle" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-start">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="formCheck1"
                      />
                    </td>
                    <td>OMA2Q582</td>
                    <td>Doe</td>
                    <td>William</td>
                    <td>55 Clark St, Brooklyn</td>
                    <td>60601 </td>
                    <td>10 Miles </td>
                    <td>123-456-7890</td>
                    <td>16102347312</td>
                    <td>Male</td>
                    <td>English</td>
                    <td>01/10/2025</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td>Lorem ipsum dolor.</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td className="sm-btn text-end action-buttons ">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-primary-new"
                        data-bs-toggle="modal"
                        data-bs-target="#sendMessage"
                        data-bs-placement="start"
                        title="Send Message"
                      >
                        <i className="ri-send-plane-fill label-icon align-middle text-white" />
                      </button>
                      <button
                        type="button"
                        className="btn btn-warning btn-warning-new btn-sm "
                        title="Log"
                        data-tooltip="Log"
                      >
                        <i className="ri-login-box-line label-icon text-white align-middle" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-start">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="formCheck1"
                      />
                    </td>
                    <td>OMA2Q582</td>
                    <td>Doe</td>
                    <td>William</td>
                    <td>55 Clark St, Brooklyn</td>
                    <td>60601 </td>
                    <td>10 Miles </td>
                    <td>123-456-7890</td>
                    <td>16102347312</td>
                    <td>Male</td>
                    <td>English</td>
                    <td>01/10/2025</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td>Lorem ipsum dolor.</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td className="sm-btn text-end action-buttons ">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-primary-new"
                        data-bs-toggle="modal"
                        data-bs-target="#sendMessage"
                        data-bs-placement="start"
                        title="Send Message"
                      >
                        <i className="ri-send-plane-fill label-icon align-middle text-white" />
                      </button>
                      <button
                        type="button"
                        className="btn btn-warning btn-warning-new btn-sm "
                        title="Log"
                        data-tooltip="Log"
                      >
                        <i className="ri-login-box-line label-icon text-white align-middle" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-start">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="formCheck1"
                      />
                    </td>
                    <td>OMA2Q582</td>
                    <td>Doe</td>
                    <td>William</td>
                    <td>55 Clark St, Brooklyn</td>
                    <td>60601 </td>
                    <td>10 Miles </td>
                    <td>123-456-7890</td>
                    <td>16102347312</td>
                    <td>Male</td>
                    <td>English</td>
                    <td>01/10/2025</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td>Lorem ipsum dolor.</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td className="sm-btn text-end action-buttons ">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-primary-new"
                        data-bs-toggle="modal"
                        data-bs-target="#sendMessage"
                        data-bs-placement="start"
                        title="Send Message"
                      >
                        <i className="ri-send-plane-fill label-icon align-middle text-white" />
                      </button>
                      <button
                        type="button"
                        className="btn btn-warning btn-warning-new btn-sm "
                        title="Log"
                        data-tooltip="Log"
                      >
                        <i className="ri-login-box-line label-icon text-white align-middle" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-start">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="formCheck1"
                      />
                    </td>
                    <td>OMA2Q582</td>
                    <td>Doe</td>
                    <td>William</td>
                    <td>55 Clark St, Brooklyn</td>
                    <td>60601 </td>
                    <td>10 Miles </td>
                    <td>123-456-7890</td>
                    <td>16102347312</td>
                    <td>Male</td>
                    <td>English</td>
                    <td>01/10/2025</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td>Lorem ipsum dolor.</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td className="sm-btn text-end action-buttons ">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-primary-new"
                        data-bs-toggle="modal"
                        data-bs-target="#sendMessage"
                        data-bs-placement="start"
                        title="Send Message"
                      >
                        <i className="ri-send-plane-fill label-icon align-middle text-white" />
                      </button>
                      <button
                        type="button"
                        className="btn btn-warning btn-warning-new btn-sm "
                        title="Log"
                        data-tooltip="Log"
                      >
                        <i className="ri-login-box-line label-icon text-white align-middle" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-start">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="formCheck1"
                      />
                    </td>
                    <td>OMA2Q582</td>
                    <td>Doe</td>
                    <td>William</td>
                    <td>55 Clark St, Brooklyn</td>
                    <td>60601 </td>
                    <td>10 Miles </td>
                    <td>123-456-7890</td>
                    <td>16102347312</td>
                    <td>Male</td>
                    <td>English</td>
                    <td>01/10/2025</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td>Lorem ipsum dolor.</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td className="sm-btn text-end action-buttons ">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-primary-new"
                        data-bs-toggle="modal"
                        data-bs-target="#sendMessage"
                        data-bs-placement="start"
                        title="Send Message"
                      >
                        <i className="ri-send-plane-fill label-icon align-middle text-white" />
                      </button>
                      <button
                        type="button"
                        className="btn btn-warning btn-warning-new btn-sm "
                        title="Log"
                        data-tooltip="Log"
                      >
                        <i className="ri-login-box-line label-icon text-white align-middle" />
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-start">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="formCheck1"
                      />
                    </td>
                    <td>OMA2Q582</td>
                    <td>Doe</td>
                    <td>William</td>
                    <td>55 Clark St, Brooklyn</td>
                    <td>60601 </td>
                    <td>10 Miles </td>
                    <td>123-456-7890</td>
                    <td>16102347312</td>
                    <td>Male</td>
                    <td>English</td>
                    <td>01/10/2025</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td>Lorem ipsum dolor.</td>
                    <td>03/12/2025</td>
                    <td>05/20/2025</td>
                    <td className="sm-btn text-end action-buttons ">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm btn-primary-new"
                        data-bs-toggle="modal"
                        data-bs-target="#sendMessage"
                        data-bs-placement="start"
                        title="Send Message"
                      >
                        <i className="ri-send-plane-fill label-icon align-middle text-white" />
                      </button>
                      <button
                        type="button"
                        className="btn btn-warning btn-warning-new btn-sm "
                        title="Log"
                        data-tooltip="Log"
                      >
                        <i className="ri-login-box-line label-icon text-white align-middle" />
                      </button>
                    </td>
                  </tr> */}
                </tbody>
              </table>
            </div>
            {/* pagination start */}
            <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-2">
              <div className="col-sm">
                <div className="text-muted">
                  Showing <span className="fw-semibold">10</span> of{" "}
                  <span className="fw-semibold">25</span>
                  Results
                </div>
              </div>
              <div className="col-sm-auto  mt-3 mt-sm-0">
                <ul className="pagination pagination-separated pagination-sm mb-0 justify-content-center">
                  <li className="page-item disabled">
                    <a href="#" className="page-link">
                      ←
                    </a>
                  </li>
                  <li className="page-item">
                    <a href="#" className="page-link">
                      1
                    </a>
                  </li>
                  <li className="page-item active">
                    <a href="#" className="page-link">
                      2
                    </a>
                  </li>
                  <li className="page-item">
                    <a href="#" className="page-link">
                      3
                    </a>
                  </li>
                  <li className="page-item">
                    <a href="#" className="page-link">
                      →
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {/* pagination end */}
          </div>
        </div>
      </div>
    </>
  );
}
