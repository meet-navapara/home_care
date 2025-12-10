import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import {
  ExportCallLogs,
  GetCallLogs,
  GetCallLogsHistory,
} from "../../../../../Redux/Thunks/Admin/AIWorkFlowAgentThunks";
import { DateTimeFromISOString } from "../../../../../Utility/DateTimeFromISOString/DateTimeFromISOString";
import Loader from "../../../../../Utility/Loader/Loader";

import NoDataFound from "../../../../../Utility/NoDataFound/NoDataFound";
import DateRangePicker from "../../../../../Utility/DatePicker/DateRangePicker";
import Pagination from "../../../../../Utility/Pagination/Pagination";
import { SystemMaster } from "../../../../../Redux/Thunks/AuthThunks";
import { TimeFromISOString } from "../../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import { Spinner } from "react-bootstrap";

export default function CallLogs() {
  const dispatch = useDispatch();
  const calllogsLoading = useSelector(
    (state) => state.aiWorkflowAgent?.loading?.GetCallLogs
  );

  const callLogsHistoryLoading = useSelector(
    (state) => state.aiWorkflowAgent?.loading?.GetCallLogsHistory
  );
  console.log(calllogsLoading);
  const getCallLogsData = useSelector(
    (state) => state.aiWorkflowAgent?.get_call_logs
  );
  const getCallLogsHistoryData = useSelector(
    (state) => state.aiWorkflowAgent?.get_call_logs_history
  );

  const StatusFilter = useSelector(
    (state) => state.auth?.static_fields
  )?.filter(
    (item) => item.SystemModule == "ComplianceAgent" && item.Type == "Status"
  );
  const FollowUpFilter = useSelector(
    (state) => state.auth?.static_fields
  )?.filter(
    (item) => item.SystemModule == "ComplianceAgent" && item.Type == "FollowUp"
  );
  console.log(StatusFilter);
  const exportLoader = useSelector(
    (state) => state.apiStatus.loading?.call_logs_export
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    tab: "call-logs",
    CaregiverName: searchParams.get("CaregiverName") ?? "",
    CaregiverCode: searchParams.get("CaregiverCode") ?? "",
    Status: searchParams.get("Status") ?? "",
    FollowUp: searchParams.get("FollowUp") ?? "",
    StartDate: searchParams.get("StartDate") || "",
    EndDate: searchParams.get("EndDate") || "",
  });
  const hasFilters = Array.from(searchParams.entries()).some(([k, v]) => {
    if (!v) return false; // empty value ignore

    const lowerKey = k.toLowerCase();

    if (lowerKey === "tab" || lowerKey === "page") return false;

    return true;
  });

  // Handle onChange for inputs
  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleDateRangeChange = ({ startDate, endDate }) => {
    setFilters({
      ...filters,
      StartDate: startDate,
      EndDate: endDate,
    });
  };

  // On filter submit/update URL & API
  const handleFilter = (e) => {
    e.preventDefault();
    const params = {};
    Object.keys(filters).forEach((k) => {
      if (filters[k]) params[k] = filters[k];
    });
    setSearchParams(params, { replace: true });
    getCallLogsFunc(params);
  };

  // On reset
  const handleReset = () => {
    const defaultFilters = {
      tab: "call-logs",
      CaregiverName: "",
      CaregiverCode: "",
      Status: "",
      FollowUp: "",
      StartDate: "",
      EndDate: "",
      Page: 1,
    };
    setFilters(defaultFilters);
    setSearchParams({ tab: "call-logs" });
    getCallLogsFunc(defaultFilters);
  };

  // Redux API call with all filter params
  const getCallLogsFunc = (params = {}) => {
    // Isolate 'tab' if accidentally present
    const filteredParams = { ...params };
    delete filteredParams.tab;
    dispatch(GetCallLogs(filteredParams));
  };

  // On mount/URL param change, reload data (all filter keys consistent)
  useEffect(() => {
    getCallLogsFunc({
      CaregiverName: searchParams.get("CaregiverName") ?? "",
      CaregiverCode: searchParams.get("CaregiverCode") ?? "",
      Status: searchParams.get("Status") ?? "",
      FollowUp: searchParams.get("FollowUp") ?? "",
      StartDate: searchParams.get("StartDate") || "",
      EndDate: searchParams.get("EndDate") || "",
    });
    // eslint-disable-next-line
  }, []);

  const GetCallLogsHistoryFunc = async (item) => {
    if (item?.Id) {
      await dispatch(GetCallLogsHistory(item.Id));
    }
  };
  const getSystemMasterFunc = async () => {
    await dispatch(SystemMaster());
  };

  useEffect(() => {
    getSystemMasterFunc();
  }, []);

  const handlePageChange = (newPage) => {
    // Update the filters with the new page
    setFilters((prevFilter) => {
      const updatedFilters = { ...prevFilter, Page: newPage };

      // Update URL with new page
      return updatedFilters;
    });

    setSearchParams((prevParams) => {
      // Create a copy of the current search params
      const updatedParams = new URLSearchParams(prevParams);
      if (filters["Page"]) {
        updatedParams.set("Page", newPage); // Add or update the parameter
      }
      const paramsObject = {};
      updatedParams.forEach((value, key) => {
        paramsObject[key] = value;
      });

      getCallLogsFunc(paramsObject);
      // Return the updated params object
      return updatedParams;
    });
  };

  const handleExportData = async () => {
    const newParams = {};
    console.log(filters);
    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value && Array.isArray(value) && value.length > 0) {
        newParams[key] = value.join(","); // multi-select ko comma separated string bana ke bhejo
      } else if (value && !Array.isArray(value)) {
        if (key === "StartDate" || key === "EndDate") {
          newParams[key] = moment(value).format("MM/DD/YYYY");
        } else {
          newParams[key] = value;
        }
      }
    });

    if ("Page" in filters) newParams["Page"] = 1;

    console.log(newParams);
    delete newParams.tab;
    const updateData = { ...newParams, ExportData: true };

    await dispatch(
      ExportCallLogs({ data: updateData, buttonKey: "call_logs_export" })
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 w-full mx-auto">
      <div className="flex justify-between pb-2 items-center">
        <h4 className="text-lg font-semibold text-theme-red mb-2 flex items-center">
          Calls Logs
        </h4>
        <button
          onClick={handleExportData}
          className="btn-padding btn btn-success btn-success-new  px-3"
          disabled={
            exportLoader || getCallLogsData?.data?.length > 0 ? false : true
          }
        >
          {exportLoader ? (
            <Spinner animation="border" size="sm" />
          ) : (
            <i className="ri-download-2-line mr-1"></i>
          )}{" "}
          Export
        </button>
      </div>
      {console.log(hasFilters)}
      <form onSubmit={handleFilter}>
        <div className="mb-2">
          <div className="card-body accordion accordion-flush sm-pad p-0 filter-block-list">
            <div className="accordion-item">
              <div className="accordion-header" id="flush-heading1">
                <button
                  className={`${
                    hasFilters ? "" : "collapsed"
                  } accordion-button  pading-filter-heading border p-2`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#flush-collapse1"
                  aria-expanded="false"
                  aria-controls="flush-collapse1"
                >
                  <h5 className="mb-0">Filter</h5>
                </button>
              </div>
              <div
                id="flush-collapse1"
                className={`${
                  hasFilters ? "show" : ""
                } accordion-collapse border-end border-bottom border-start visible collapse`}
                aria-labelledby="flush-heading2"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body digital-card-row">
                  <div className="row align-items-end gy-1">
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="filter_name">
                        Caregiver Name
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100"
                        id="filter_name"
                        name="CaregiverName"
                        value={filters.CaregiverName}
                        onChange={handleFilterChange}
                        placeholder=""
                      />
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="filter_code">
                        Caregiver Code
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100"
                        id="filter_code"
                        name="CaregiverCode"
                        value={filters.CaregiverCode.replace(/[^0-9]/g, "")}
                        onChange={handleFilterChange}
                        maxLength={11}
                        placeholder=""
                      />
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="filter_date">
                        Date
                      </label>
                      <DateRangePicker
                        onChange={handleDateRangeChange}
                        startDate={filters.StartDate}
                        endDate={filters.EndDate}
                        selectsRange
                        className="form-control form-control-sm"
                        dateFormat="MM/DD/YYYY"
                        style={{ width: "100%" }}
                      />
                      {/* <input
                        type="date"
                        className="form-control form-control-sm w-100"
                        id="filter_date"
                        name="date"
                        value={filters.date}
                        onChange={handleFilterChange}
                        placeholder=""
                      /> */}
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="filter_FollowUp">
                        Follow Up
                      </label>
                      <select
                        className="form-select form-select-sm"
                        id="filter_FollowUp"
                        name="FollowUp"
                        value={filters.FollowUp}
                        onChange={handleFilterChange}
                      >
                        <option value="">Select</option>
                        {FollowUpFilter?.map((item, index) => (
                          <option key={index} value={item.FieldValue}>
                            {item.FieldLabel}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="filter_Status">
                        Status
                      </label>
                      <select
                        className="form-select form-select-sm"
                        id="filter_Status"
                        name="Status"
                        value={filters.Status}
                        onChange={handleFilterChange}
                      >
                        <option value="">Select</option>
                        {StatusFilter?.map((item, index) => (
                          <option key={index} value={item.FieldValue}>
                            {item.FieldLabel}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-xl-auto flex items-center mb-1 col-sm-6">
                      <div className="">
                        <button
                          type="submit"
                          className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                        >
                          Filter
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="btn btn-sm btn-danger btn-danger-new fs-13"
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
      </form>

      <table className="table table-striped table-bordered table-responsive-sm table-sm">
        <thead className="table-light">
          <tr className="bg-gray-100">
            <th>Caregiver Name</th>
            <th>Caregiver Code</th>
            <th>Date & Time</th>
            <th>Follow-up</th>
            <th>Status</th>

            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {calllogsLoading ? (
            <tr className="relative h-[300px]">
              <Loader />
            </tr>
          ) : getCallLogsData?.data?.length > 0 ? (
            getCallLogsData?.data?.map((item, idx) => (
              <tr key={item.Id || idx}>
                <td>{item.CaregiverName ?? "N/A"}</td>
                <td>{item.CaregiverCode ?? "N/A"}</td>
                <td>
                  {item.CreatedAt
                    ? DateTimeFromISOString(item.CreatedAt)
                    : "N/A"}
                </td>
                <td>{item.FollowUp}</td>
                <td>
                  <span>{item.Status}</span>
                </td>

                <td>
                  <button
                    data-tooltip="View Details"
                    className="btn-sm btn-primary text-[#fff] btn"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasExample12345"
                    aria-controls="offcanvasExample12345"
                    onClick={() => GetCallLogsHistoryFunc(item)}
                  >
                    <i className="ri-eye-line"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <NoDataFound colSpan={6} content={"No Call Logs Found"} />
          )}
        </tbody>
      </table>
      <Pagination
        handlePageChange={handlePageChange}
        listingData={getCallLogsData?.data}
        totalResults={getCallLogsData?.total}
        totalPages={getCallLogsData?.totalPages}
        currentPage={getCallLogsData?.currentPage}
      />

      {/* Call Logs View Details */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex={-1}
        id="offcanvasExample12345"
        aria-labelledby="offcanvasExample12345Label"
        data-bs-backdrop="static"
      >
        <div className="offcanvas-header py-2 bg-[#9c1510]">
          <h5
            className="offcanvas-title  text-white"
            id="offcanvasExample12345Label"
          >
            {getCallLogsHistoryData?.callinfo?.CaregiverName ?? "N/A"}
          </h5>
          <button
            type="button"
            className="btn-close invert opacity-100 btn-close-view-call"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        {callLogsHistoryLoading ? (
          <Loader />
        ) : (
          <div className="offcanvas-body">
            <ul className="list-group callView">
              {[getCallLogsHistoryData?.callinfo]?.map((item, index) => (
                <>
                  <li className={`list-group-item  bg-[#f8f8ff]`}>
                    <strong>Caregiver Name:</strong>{" "}
                    <span>{item?.CaregiverName ?? "N/A"}</span>
                  </li>
                  <li className="list-group-item bg-white">
                    <strong>Caregiver Code:</strong>{" "}
                    <span>{item?.CaregiverCode ?? "N/A"}</span>
                  </li>
                  <li className="list-group-item bg-[#f8f8ff]">
                    <strong>Compliance Item:</strong>{" "}
                    <span>{item?.ComplianceItem ?? "N/A"}</span>
                  </li>
                  <li className="list-group-item bg-white">
                    <strong>Date:</strong>{" "}
                    <span>
                      {DateTimeFromISOString(item?.CreatedAt) ?? "N/A"}
                    </span>
                  </li>
                  <li className="list-group-item bg-[#f8f8ff]">
                    <strong>Duration:</strong>{" "}
                    <span>
                      {item?.Duration ? item?.Duration + " sec." : "N/A"}
                    </span>
                  </li>
                  <li className="list-group-item bg-white">
                    <strong>Status:</strong>{" "}
                    <span>{item?.Status ?? "N/A"}</span>
                  </li>
                </>
              ))}
            </ul>

            <div className="call-logs mt-4">
              <div className="border rounded-lg shadow-sm bg-white rounded overflow-hidden">
                <h3 className="mb-2 text-[18px] py-3 px-3 font-semibold text-dark bg-light flex items-center gap-2">
                  <i className="ri-file-list-3-line text-dark" /> Transcript
                </h3>
                <div className="space-y-3 p-3 call-logs-transcript">
                  {getCallLogsHistoryData?.history?.length > 0 ? (
                    getCallLogsHistoryData?.history?.map((item, index) => (
                      <div className="call-transcript-block border-[1px] px-3 py-2 mb-3 rounded-lg bg-[#fbfbff]">
                        <h2
                          className={`${
                            item?.Role == "user" ? "text-danger" : ""
                          } text-[15px] font-medium mb-0 text-theme-one`}
                        >
                          {item?.Role?.charAt(0).toUpperCase() +
                            item?.Role?.slice(1)}
                          {/* <span className="float-end text-muted space-nowrap text-[13px] mt-1">
                            [
                            {TimeFromISOString(item?.ContentTime)
                              .replace(" AM", "")
                              .replace(" PM", "")}
                            ]
                          </span> */}
                        </h2>
                        <p className="text-[13px] text-sm text-gray-700 mb-0">
                          {item?.Content}
                        </p>
                      </div>
                    ))
                  ) : (
                    <h2 className="text-[13px] text-sm text-gray-700 mb-0 text-center">
                      No Transcript Found
                    </h2>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
