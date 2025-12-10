/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  GetBulkPrintData,
  TimeSheetMgmtExport,
  TimeSheetMgmtFilter,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";
import CustomMultiSelect from "../../../../Utility/MultiSelect/MultiSelect"; // apne path ke hisab se adjust karein
import Loader from "../../../../Utility/Loader/Loader";
import formatPhoneNumber from "../../../../Utility/FormatUSNumber/FormatUSNumber";
import TimesheetBulkPrintExport from "./TimesheetBulkPrintExport";

export default function TimesheetDigitalSystemFilter({
  setFilters,
  filters,
  setSearchParams,
  timesheetListFunc,
  timesheetData,
  handleSend,
  searchParams,
  selectedData,
  handleSendAll,
  listColumnsArray,
  selectedColumns,
  handleColumnsMultiSelectChange,
  lisColumnsOptions,
  hiddenDropdownColumns,
}) {
  const dispatch = useDispatch();
  const dbCheck = useSelector((state) => state.auth?.db_check);
  const timesheetFilterLoader = useSelector(
    (state) => state?.timesheet?.loading?.TimeSheetMgmtFilter
  );

  const patientStatus = useSelector(
    (state) => state?.timesheet?.filterData?.patientStatus
  );
  const caregiverStatus = useSelector(
    (state) => state?.timesheet?.filterData?.caregiverStatus
  );
  const PatientBranch = useSelector(
    (state) => state?.timesheet?.filterData?.branchs
  );
  const PatientTeams = useSelector(
    (state) => state?.timesheet?.filterData?.patientTeams
  );
  const Disciplines = useSelector(
    (state) => state?.timesheet?.filterData?.disciplines
  );
  const Coordinators = useSelector(
    (state) => state?.timesheet?.filterData?.coordinators
  );
  const Contracts = useSelector(
    (state) => state?.timesheet?.filterData?.Contracts
  );
  const TemplateNotes = useSelector(
    (state) => state?.timesheet?.filterData?.TemplateNotes
  );
  const Offices = useSelector((state) => state?.timesheet?.filterData?.offices);
  const Agencies = useSelector(
    (state) => state?.timesheet?.filterData?.agencies
  );
  const patientStatusOptions =
    patientStatus?.map((item) => ({
      value: item.StatusId,
      label: item.StatusName,
    })) || [];

  const CaregiverStatusOptions =
    caregiverStatus?.map((item) => ({
      value: item.StatusName,
      label: item.StatusName,
    })) || [];

  const patientBranchOptions =
    PatientBranch?.map((item) => ({
      value: item.BranchID,
      label: item.BranchName,
    })) || [];

  const patientTeamsOptions =
    PatientTeams?.map((item) => ({
      value: item.PatientTeamID,
      label: item.TeamName,
    })) || [];
  const disciplineOptions =
    Disciplines?.map((item) => ({
      value: item,
      label: item,
    })) || [];

  const coordinatorsOptions =
    Coordinators?.map((item) => ({
      value: item.CoordinatorID,
      label: item.Coordinators,
    })) || [];
  const contractsOptions =
    Contracts?.map((item) => ({
      value: item.ContractID,
      label: item.ContractName,
    })) || [];
  const requestEditOptions = [
    { value: 1, label: "Awaiting Approval" },
    { value: 2, label: "Approved" },
    { value: 3, label: "Rejected" },
  ];
  const notesTemplatesOptions = [
    { value: "None", label: "None" },
    ...(TemplateNotes?.map((item) => ({
      value: item.Id,
      label: item.TemplateTitle,
    })) || []),
  ];

  const officesOptions =
    Offices?.map((item) => ({
      value: item.OfficeID,
      label: item.OfficeName,
    })) || [];
  const agenciesOptions =
    Agencies?.map((item) => ({
      value: item?.AgencyID,
      label: item.AgencyName,
    })) || [];

  // Normal input handler
  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    if (name === "CaregiverPhone" || name === "PatientPhoneNumber") {
      const sanitizedValue = value.replace(/[^0-9-]/g, "");
      setFilters((prev) => ({
        ...prev,
        [name]: sanitizedValue,
      }));
    } else {
      setFilters({
        ...filters,
        [name]: type === "checkbox" ? checked : value,
      });
    }
  };

  const handleSSNChange = (e) => {
    let { name, value } = e.target;
    if (name === "SSN") {
      value = value.replace(/\D/g, "");
      value = value.slice(0, 9);
      if (value.length > 5) {
        value = value.replace(/^(\d{3})(\d{2})(\d{0,4}).*/, "$1-$2-$3");
      } else if (value.length > 3) {
        value = value.replace(/^(\d{3})(\d{0,2})/, "$1-$2");
      }
      setFilters((prev) => ({
        ...prev,
        [name]: value,
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleDateRangeChange = ({ startDate, endDate }) => {
    setFilters({
      ...filters,
      VisitStartDate: startDate,
      VisitEndDate: endDate,
    });
  };

  const handleTimelyDateRangeChange = ({ startDate, endDate }) => {
    setFilters({
      ...filters,
      TFVisitStartDate: startDate,
      TFVisitEndDate: endDate,
    });
  };

  // Multi-select change handler
  const handleMultiSelectChange = (selectedValues, key) => {
    setFilters({
      ...filters,
      [key]: selectedValues,
    });
  };

  const handleCheckboxChange = (flag) => {
    setFilters((prev) => {
      const newValue = prev[flag] == "" ? 1 : prev[flag] == 1 ? "" : 1;
      return { ...prev, [flag]: newValue };
    });

    setSearchParams((prevParams) => {
      const updatedParams = new URLSearchParams(prevParams);
      if (filters[flag] == "" || filters[flag] == 1) {
        if (filters[flag] == 1) updatedParams.delete(flag);
        else updatedParams.set(flag, 1);
      }
      if (updatedParams.has("ShowStoreTimesheet"))
        updatedParams.delete("ShowStoreTimesheet");
      if (updatedParams.has("DataFlag")) updatedParams.delete("DataFlag");
      const paramsObject = {};
      updatedParams.forEach((value, key) => {
        paramsObject[key] = value;
      });
      timesheetListFunc({
        ...paramsObject,
        ShowStoreTimesheet: updatedParams.get("ShowStoreTimesheet"),
      });
      return updatedParams;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newParams = {};

    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value && Array.isArray(value) && value.length > 0) {
        newParams[key] = value.join(","); // multi-select ko comma separated string bana ke bhejo
      } else if (value && !Array.isArray(value)) {
        if (key === "VisitStartDate" || key === "VisitEndDate") {
          newParams[key] = moment(value).format("MM/DD/YYYY");
        } else {
          newParams[key] = value;
        }
      }
    });

    if ("Page" in filters) newParams["Page"] = 1;

    // 🔥 yaha ShowStoreTimesheet ko hata diya
    delete newParams["ShowStoreTimesheet"];

    await setSearchParams(newParams);
    timesheetListFunc(newParams);
  };

  const exportLoading = useSelector(
    (state) => state.apiStatus?.loading?.timesheet_export
  );
  const bulkExportLoading = useSelector(
    (state) => state.timesheet?.loading?.GetBulkPrintData
  );
  const dataView = useSelector((state) => state?.timesheet?.bulk_print_data);
  const handleExport = async () => {
    const newParams = {};
    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value && Array.isArray(value) && value.length > 0) {
        newParams[key] = value.join(","); // multi-select ko comma separated string bana ke bhejo
      } else if (value && !Array.isArray(value)) {
        if (key === "VisitStartDate" || key === "VisitEndDate") {
          newParams[key] = moment(value).format("MM/DD/YYYY");
        } else {
          newParams[key] = value;
        }
      }
    });

    if ("Page" in filters) newParams["Page"] = 1;
    const updateData = { ...newParams, ExportData: true };
    await dispatch(
      TimeSheetMgmtExport({ data: updateData, buttonKey: "timesheet_export" })
    ).unwrap();
  };

  const handleReset = () => {
    const resetData = {
      VisitStartDate: moment().subtract(1, "days").format("MM/DD/YYYY"),
      VisitEndDate: moment().subtract(1, "days").format("MM/DD/YYYY"),
      CaregiverName: "",
      CaregiverCode: "",
      CaregiverPhone: "",
      PatientName: "",
      PatientStatus: [],
      CaregiverStatus: [],
      PatientAdmissionID: "",
      PatientPhoneNumber: "",
      SSN: "",
      PatientID: "",
      PatientTeam: [],
      PatientLocation: "",
      PatientBranch: [],
      Discipline: [],
      MedicaidID: "",
      Coordinators: [],
      Offices: [],
      Agencys: [],
      TFVisitStartDate: "",
      TFVisitEndDate: "",
      TSFlag: "",
      TRFlag: "",
      IsPushHHAFlag: "",
      PrebillingStatus: false,
      MissingAllDuties: false,
      IncompleteEVV: false,
      Page: 1,
    };
    setFilters(resetData);
    setSearchParams({});
    timesheetListFunc(resetData);
  };

  useEffect(() => {
    dispatch(TimeSheetMgmtFilter());
  }, []);

  const bulkExport = async () => {
    const newParams = {};
    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value && Array.isArray(value) && value.length > 0) {
        newParams[key] = value.join(",");
      } else if (value && !Array.isArray(value)) {
        if (key === "VisitStartDate" || key === "VisitEndDate") {
          newParams[key] = moment(value).format("MM/DD/YYYY");
        } else {
          newParams[key] = value;
        }
      }
    });

    if ("Page" in filters) newParams["Page"] = 1;
    let updateData = { ...newParams, exportall: true };
    await dispatch(GetBulkPrintData(updateData)).unwrap();
  };

  return (
    <>
      <div className="row">
        <div className=" col-12">
          <div className="card p-3">
            <h3 className="text-theme-red text-[25px] font-medium mb-2">
              Instructions:
            </h3>
            <p className="instruction-text mb-0 ft-14 lh-lg text-justify text-dark text-[15px] font-medium">
              Click the send message icon located on the right side of the
              dashboard to send the timesheet to the designated caregiver. Once
              sent, the "Timesheet Sent" column will display "YES" and turn
              green, indicating receipt. After the caregiver sends the timesheet
              to the office, the "Timesheet Received" column will display "YES"
              and turn green. Click the view button to view the timesheet to
              ensure accuracy, including schedule times, duties, and caregiver
              and patient signatures. After confirming accuracy, Use the HHA
              push feature to update visit details - start and end time, duties,
              and timesheet on HHA Exchange.
            </p>
          </div>
        </div>
        <div className="col-12 z-[1]">
          <div className="card mb-3">
            <div className="card-body p-0 digital-card-body">
              <div
                className="accordion accordion-flush border p-0 filter-block-list"
                id="accordionTsMgmtExample"
              >
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button pading-filter-heading ${
                        searchParams.get("VisitStartDate") &&
                        searchParams.get("VisitEndDate")
                          ? ""
                          : "collapsed"
                      }`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#TsMgmt-collapseOne"
                      aria-expanded="true"
                      aria-controls="TsMgmt-collapseOne"
                    >
                      <h5 className="mb-0 font-medium">Filter</h5>
                    </button>
                  </h2>
                  <div
                    id="TsMgmt-collapseOne"
                    className={`accordion-collapse collapse visible ${
                      searchParams.get("VisitStartDate") &&
                      searchParams.get("VisitEndDate")
                        ? "show"
                        : ""
                    }`}
                    data-bs-parent="#accordionTsMgmtExample"
                  >
                    <div className="accordion-body digital-card-row p-4 ">
                      {timesheetFilterLoader ? (
                        <Loader />
                      ) : (
                        <form onSubmit={handleSubmit}>
                          <div className="row gy-1 items-center">
                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="form-label mb-0">
                                Visited Date Range
                              </label>
                              <DateRangePicker
                                onChange={handleDateRangeChange}
                                startDate={filters.VisitStartDate}
                                endDate={filters.VisitEndDate}
                                selectsRange
                                className="form-control w-full form-control-sm"
                                dateFormat="MM/DD/YYYY"
                                type={"maxDate"}
                              />
                            </div>

                            {/* Agency Multi-Select */}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Agency</label>
                              <CustomMultiSelect
                                options={agenciesOptions}
                                selectedValues={filters.Agency || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(selected, "Agency")
                                }
                                placeholder="Select Agency"
                              />
                            </div>
                            {/* Offices Multi-Select */}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Offices</label>
                              <CustomMultiSelect
                                options={officesOptions}
                                selectedValues={filters.Offices || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(selected, "Offices")
                                }
                                placeholder="Select Offices"
                              />
                            </div>

                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">Caregiver Name</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="CaregiverName"
                                value={filters.CaregiverName}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">Caregiver Code</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="CaregiverCode"
                                value={filters.CaregiverCode}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">Caregiver Phone</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="CaregiverPhone"
                                value={formatPhoneNumber(
                                  filters.CaregiverPhone
                                )}
                                maxLength={14}
                                onChange={handleChange}
                              />
                            </div>
                            {/* caregiver Status Multi-Select */}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Caregive Status</label>
                              <CustomMultiSelect
                                options={CaregiverStatusOptions}
                                selectedValues={filters.CaregiverStatus || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(
                                    selected,
                                    "CaregiverStatus"
                                  )
                                }
                                placeholder="Select Status"
                              />
                            </div>
                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">Caregiver SSN</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="SSN"
                                value={filters.SSN}
                                maxLength={14}
                                onChange={handleSSNChange}
                              />
                            </div>
                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">Patient Name</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="PatientName"
                                value={filters.PatientName}
                                onChange={handleChange}
                              />
                            </div>

                            {/* Patient Status Multi-Select */}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Patient Status</label>
                              <CustomMultiSelect
                                options={patientStatusOptions}
                                selectedValues={filters.PatientStatus || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(
                                    selected,
                                    "PatientStatus"
                                  )
                                }
                                placeholder="Select Patient Status"
                              />
                            </div>

                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">Patient Phone</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="PatientPhoneNumber"
                                value={formatPhoneNumber(
                                  filters.PatientPhoneNumber
                                )}
                                maxLength={14}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">Medicaid ID</label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="MedicaidID"
                                value={filters.MedicaidID}
                                onChange={handleChange}
                              />
                            </div>
                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">Timely Filing Date</label>
                              <DateRangePicker
                                onChange={handleTimelyDateRangeChange}
                                startDate={filters.TFVisitStartDate}
                                endDate={filters.TFVisitEndDate}
                                selectsRange
                                className="form-control w-full form-control-sm"
                                dateFormat="MM/DD/YYYY"
                              />
                            </div>

                            {/* Patient Admission ID */}
                            <div className="col-xl-2 col-sm-6 mb-2">
                              <label className="mb-0">
                                Patient Admission ID
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                name="PatientAdmissionID"
                                value={filters.PatientAdmissionID}
                                onChange={handleChange}
                              />
                            </div>

                            {/* Patient Team Multi-Select */}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Patient Team</label>
                              <CustomMultiSelect
                                options={patientTeamsOptions}
                                selectedValues={filters.PatientTeam || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(
                                    selected,
                                    "PatientTeam"
                                  )
                                }
                                placeholder="Select Patient Team"
                              />
                            </div>

                            {/* Patient Branch Multi-Select */}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Patient Location</label>
                              <CustomMultiSelect
                                options={patientBranchOptions}
                                selectedValues={filters.PatientBranch || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(
                                    selected,
                                    "PatientBranch"
                                  )
                                }
                                placeholder="Select Location"
                              />
                            </div>

                            {/* Discipline Multi-Select */}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Discipline</label>
                              <CustomMultiSelect
                                options={disciplineOptions}
                                selectedValues={filters.Discipline || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(
                                    selected,
                                    "Discipline"
                                  )
                                }
                                placeholder="Select Discipline"
                              />
                            </div>

                            {/* Coordinators Multi-Select */}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Coordinators</label>
                              <CustomMultiSelect
                                options={coordinatorsOptions}
                                selectedValues={filters.Coordinators || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(
                                    selected,
                                    "Coordinators"
                                  )
                                }
                                placeholder="Select Coordinators"
                              />
                            </div>
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Contracts</label>

                              <CustomMultiSelect
                                options={contractsOptions}
                                selectedValues={filters.Contract || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(selected, "Contract")
                                }
                                placeholder="Select Contract"
                              />
                            </div>
                            {timesheetData?.DisableEditRequestFlag
                              ?.DisableEditRequestFlag ? (
                              ""
                            ) : (
                              <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                                <label className="mb-0">
                                  Request Edit Status
                                </label>

                                <CustomMultiSelect
                                  options={requestEditOptions}
                                  selectedValues={
                                    filters.RequestEditStatus || []
                                  }
                                  onChange={(selected) =>
                                    handleMultiSelectChange(
                                      selected,
                                      "RequestEditStatus"
                                    )
                                  }
                                  placeholder="Select Requests"
                                />
                              </div>
                            )}
                            <div className="col-xl-2 col-sm-6 mb-2 form-select-new">
                              <label className="mb-0">Notes Templates</label>
                              <CustomMultiSelect
                                options={notesTemplatesOptions}
                                selectedValues={filters.TemplateNotes || []}
                                onChange={(selected) =>
                                  handleMultiSelectChange(
                                    selected,
                                    "TemplateNotes"
                                  )
                                }
                                placeholder="Select Templates"
                              />
                            </div>

                            {/* Checkbox inputs */}
                            <div className="col-xl-2 col-sm-6 mb-2 mt-3 form-select-new">
                              <label className="flex items-center gap-2 text-nowrap">
                                <input
                                  type="checkbox"
                                  className="form-check-input mt-0"
                                  name="PrebillingStatus"
                                  checked={filters.PrebillingStatus}
                                  onChange={handleChange}
                                />
                                Prebilling Status
                              </label>
                            </div>

                            <div className="col-xl-2 col-sm-6 mb-2 mt-3 form-select-new">
                              <label className="flex items-center gap-2 text-nowrap">
                                <input
                                  type="checkbox"
                                  className="form-check-input mt-0"
                                  name="IncompleteEVV"
                                  checked={filters.IncompleteEVV}
                                  onChange={handleChange}
                                />
                                Incomplete EVV Data
                              </label>
                            </div>

                            {/* Filter & Reset Buttons */}
                            <div className="col-xl-auto col-sm-6 text-end">
                              <button
                                type="submit"
                                className="btn btn-primary btn-sm fs-13"
                              >
                                Filter
                              </button>
                              &nbsp;&nbsp;
                              <button
                                type="button"
                                className="btn btn-sm fs-13 btn-danger"
                                onClick={handleReset}
                              >
                                Reset
                              </button>
                            </div>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row align-items-center">
        <div className="col-xl-12">
          <div className="card mb-2 py-2 h-inherit">
            <div className="card-body p-2 ps-3">
              <div className="row checkbox-size d-flex gap-y-2 align-items-center">
                <div className="col-auto px-2">
                  <div className="d-flex align-items-center">
                    <h5 className="mb-0 text-dark text-nowrap font-semibold text-[0.80rem]">
                      Total Results : {timesheetData?.total || 0}
                    </h5>
                  </div>
                </div>
                <div className="col-auto px-2">
                  <label className="d-flex align-items-center">
                    <input
                      className="form-check-input me-2 mt-0"
                      type="checkbox"
                      id="timesheetsSent"
                      checked={filters.TSFlag == 1}
                      onChange={() => handleCheckboxChange("TSFlag")}
                    />
                    <h5 className="mb-0 text-nowrap text-dark font-semibold text-[0.80rem]">
                      Timesheets Sent
                    </h5>
                  </label>
                </div>
                <div className="col-auto px-2">
                  <label className="d-flex align-items-center">
                    <input
                      className="form-check-input me-2 mt-0"
                      type="checkbox"
                      id="timesheetsReceived"
                      checked={filters.TRFlag == 1}
                      onChange={() => handleCheckboxChange("TRFlag")}
                    />
                    <h5 className="mb-0 text-nowrap text-dark font-semibold text-[0.80rem]">
                      Timesheets Received
                    </h5>
                  </label>
                </div>
                <div className="col-auto px-2">
                  <label className="d-flex align-items-center">
                    <input
                      className="form-check-input me-2 mt-0"
                      type="checkbox"
                      id="pushedToHHA"
                      checked={filters.IsPushHHAFlag == 1}
                      onChange={() => handleCheckboxChange("IsPushHHAFlag")}
                    />
                    <h5 className="mb-0 text-nowrap text-dark font-semibold text-[0.80rem]">
                      Timesheets Completed
                    </h5>
                  </label>
                </div>
                {timesheetData?.DisableEditRequestFlag
                  ?.DisableEditRequestFlag && (
                  <div className="col-auto px-2">
                    <label className="d-flex align-items-center">
                      <input
                        className="form-check-input me-2 mt-0"
                        type="checkbox"
                        id="requestEdit"
                        checked={filters.IsRequestEditFlag == 1}
                        onChange={() =>
                          handleCheckboxChange("IsRequestEditFlag")
                        }
                      />
                      <h5 className="mb-0 text-nowrap text-dark font-semibold text-[0.80rem]">
                        Request Edit
                      </h5>
                    </label>
                  </div>
                )}
                <div className="col-auto px-2">
                  <label className="d-flex align-items-center">
                    <input
                      className="form-check-input me-2 mt-0"
                      type="checkbox"
                      id="timesheetNotes"
                      checked={filters.IsAddedNotesFlag == 1}
                      onChange={() => handleCheckboxChange("IsAddedNotesFlag")}
                    />
                    <h5 className="mb-0 text-nowrap text-dark font-semibold text-[0.80rem]">
                      Timesheet Notes
                    </h5>
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div className="col-auto lg:ms-auto mb-2">
            <div className="flex gap-2 align-center justify-end flex-wrap">
              {/* Allow users to select which columns are visible. */}
              <div className="">
                <CustomMultiSelect
                  options={lisColumnsOptions}
                  selectedValues={selectedColumns.filter(
                    (col) => !hiddenDropdownColumns.includes(col)
                  )} // dropdown me TS, TR, HHA ko show nahi karenge
                  onChange={handleColumnsMultiSelectChange}
                  placeholder="Select Columns"
                  iconMode={true}
                />
              </div>
              {/* Send Selected */}
              {/* <button
                type="button"
                onClick={handleSend}
                className="btn-padding btn btn-sm btn-primary"
                data-bs-target={
                  selectedData?.length === 0
                    ? "#check-selected-timesheet-modal"
                    : "#send-selected-timesheet-modal"
                }
                data-bs-toggle={"modal"}
                disabled={dbCheck?.SMTPMessage || !timesheetData?.total || 0}
              >
                <i className="ri-send-plane-fill me-2 align-middle label-icon align-middle" />
                Send
              </button> */}

              {/* Send All Email */}
              <button
                type="button"
                className="btn btn-padding btn-sm btn-info flex items-center"
                onClick={() => handleSendAll("email")}
                data-bs-toggle="modal"
                data-bs-target="#sendAllTimesheetModal"
                disabled={!timesheetData?.total || 0}
              >
                <i className="ri-mail-send-line me-2"></i>
                Send Email{" "}
                <span className="bg-light p-1 text-[10px] h-[16px] flex items-center justify-center ms-2 rounded-full text-info ">
                  {" "}
                  {timesheetData?.total || 0}{" "}
                </span>
              </button>

              {/* Send All SMS */}
              <button
                type="button"
                className="btn btn-padding btn-sm btn-success flex items-center"
                onClick={() => handleSendAll("sms")}
                data-bs-toggle="modal"
                data-bs-target="#sendAllTimesheetModal"
                disabled={!timesheetData?.total || 0}
              >
                <i className="ri-message-2-line me-2"></i>
                Send SMS{" "}
                <span className="bg-light p-1 text-[10px] h-[16px] flex items-center justify-center ms-2 rounded-full text-info ">
                  {" "}
                  {timesheetData?.total || 0}{" "}
                </span>
              </button>

              {/* Export */}
              <button
                type="button"
                className="btn-padding btn btn-sm btn-warning"
                onClick={() => handleExport()}
                disabled={exportLoading || !timesheetData?.total || 0}
              >
                {exportLoading ? (
                  <span
                    className="spinner-border me-2 spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>
                ) : (
                  <i className="ri-export-line me-2 align-middle"></i>
                )}
                Export
              </button>
              {/* Bulk Export */}
              <TimesheetBulkPrintExport
                exportLoading={bulkExportLoading}
                timesheetData={timesheetData}
                bulkExport={bulkExport}
                dataView={dataView}
                filters={filters}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
