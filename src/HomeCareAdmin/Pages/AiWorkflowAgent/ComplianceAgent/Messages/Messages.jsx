import React, { useEffect, useState } from "react";
import {
  ExportMessagingLogs,
  GetMessagingLogs,
} from "../../../../../Redux/Thunks/Admin/AIWorkFlowAgentThunks";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import Loader from "../../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../../Utility/NoDataFound/NoDataFound";
import { DateTimeFromISOString } from "../../../../../Utility/DateTimeFromISOString/DateTimeFromISOString";
import Pagination from "../../../../../Utility/Pagination/Pagination";
import DateRangePicker from "../../../../../Utility/DatePicker/DateRangePicker";
import { Spinner } from "react-bootstrap";

export default function Messages() {
  const dispatch = useDispatch();
  const messaginglogsLoading = useSelector(
    (state) => state.aiWorkflowAgent?.loading?.GetMessagingLogs
  );
  console.log(messaginglogsLoading);
  const getMessaginglogsData = useSelector(
    (state) => state.aiWorkflowAgent?.get_messaging_logs
  );

  const exportLoader = useSelector(
    (state) => state.apiStatus.loading?.message_export
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    tab: "message-logs",
    CaregiverName: searchParams.get("CaregiverName") ?? "",
    CaregiverCode: searchParams.get("CaregiverCode") ?? "",
    ComplianceItem: searchParams.get("ComplianceItem") ?? "",
    CaregiverPhone: searchParams.get("CaregiverPhone") ?? "",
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
  const handleNumberChange = (e) => {
    let { name, value } = e.target;
    if (name === "CaregiverPhone") {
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

  // On filter submit/update URL & API
  const handleFilter = (e) => {
    e.preventDefault();
    const params = {};
    Object.keys(filters).forEach((k) => {
      if (filters[k]) params[k] = filters[k];
    });
    setSearchParams(params, { replace: true });
    getMessagingLogsFunc(params);
  };

  // On reset
  const handleReset = () => {
    const defaultFilters = {
      tab: "message-logs",
      CaregiverName: "",
      CaregiverCode: "",
      ComplianceItem: "",
      CaregiverPhone: "",
      StartDate: "",
      EndDate: "",
      Page: 1,
    };
    setFilters(defaultFilters);
    setSearchParams({ tab: "message-logs" });
    getMessagingLogsFunc(defaultFilters);
  };

  // Redux API call with all filter params
  const getMessagingLogsFunc = (params = {}) => {
    // Isolate 'tab' if accidentally present
    const filteredParams = { ...params };
    delete filteredParams.tab;
    dispatch(GetMessagingLogs(filteredParams));
  };

  // On mount/URL param change, reload data (all filter keys consistent)
  useEffect(() => {
    getMessagingLogsFunc({
      CaregiverName: searchParams.get("CaregiverName") ?? "",
      CaregiverCode: searchParams.get("CaregiverCode") ?? "",
      ComplianceItem: searchParams.get("ComplianceItem") ?? "",
      CaregiverPhone: searchParams.get("CaregiverPhone") ?? "",
      StartDate: searchParams.get("StartDate") || "",
      EndDate: searchParams.get("EndDate") || "",
    });
    // eslint-disable-next-line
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

      getMessagingLogsFunc(paramsObject);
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
      ExportMessagingLogs({ data: updateData, buttonKey: "message_export" })
    ).unwrap();
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 w-full  mx-auto">
      <div className="flex justify-between pb-2 items-center">
        <h4 className="text-lg font-semibold text-theme-red mb-2 flex items-center">
          Messages
        </h4>
        <button
          onClick={handleExportData}
          className="btn-padding btn btn-success btn-success-new px-3 "
          disabled={
            getMessaginglogsData?.data?.length > 0
              ? false
              : true || exportLoader
          }
        >
          {exportLoader ? (
            <Spinner size="sm" />
          ) : (
            <i className="ri-download-2-line mr-1"></i>
          )}{" "}
          Export
        </button>
      </div>
      <form onSubmit={handleFilter}>
        <div className="mb-2">
          <div
            className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
            id="accordionFlushExample"
          >
            <div className="accordion-item">
              <div className="accordion-header" id="flush-heading1">
                <button
                  className={`${
                    hasFilters ? "" : "collapsed"
                  } accordion-button pading-filter-heading border p-2`}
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
                      <label className="mb-0" htmlFor="category">
                        Caregiver Name
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="exampleFormControlInput1"
                        placeholder=""
                        value={filters.CaregiverName}
                        onChange={handleFilterChange}
                        name="CaregiverName"
                      />
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="code">
                        Caregiver Code
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="exampleFormControlInput1"
                        placeholder=""
                        value={filters.CaregiverCode.replace(/[^0-9]/g, "")}
                        onChange={handleFilterChange}
                        maxLength={11}
                        name="CaregiverCode"
                      />
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="code">
                        Compliance Item
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="exampleFormControlInput1"
                        placeholder=""
                        value={filters.ComplianceItem}
                        onChange={handleFilterChange}
                        name="ComplianceItem"
                      />
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="code">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="exampleFormControlInput1"
                        placeholder=""
                        value={filters.CaregiverPhone}
                        onChange={handleNumberChange}
                        name="CaregiverPhone"
                      />
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="basiInput">
                        Date & Time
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
            <th> Caregiver Name</th>
            <th> Code</th>
            <th> Compliance Item</th>
            <th> Phone Number</th>
            <th> Messages</th>
            <th> Status</th>
            <th> Date & Time</th>
          </tr>
        </thead>
        {console.log(getMessaginglogsData)}
        <tbody>
          {messaginglogsLoading ? (
            <tr className="relative h-[300px]">
              <Loader />
            </tr>
          ) : getMessaginglogsData?.data?.length > 0 ? (
            getMessaginglogsData?.data?.map((item, index) => (
              <tr key={index}>
                <td>{item.CaregiverName}</td>
                <td>{item.CaregiverCode}</td>
                <td>{item.ComplianceItem}</td>
                <td>{item.NotificationTextNumber}</td>
                <td>{item.SMSTemplate}</td>
                <td>
                  <div className=" text-green-500 flex items-center">
                    <i className="ri-checkbox-circle-line mr-1"></i> Sent
                  </div>
                </td>
                <td>{DateTimeFromISOString(item.CreatedAt)}</td>
              </tr>
            ))
          ) : (
            <NoDataFound colSpan={7} content={"No Data Found"} />
          )}
        </tbody>
      </table>
      <Pagination
        handlePageChange={handlePageChange}
        listingData={getMessaginglogsData?.data}
        totalResults={getMessaginglogsData?.total}
        totalPages={getMessaginglogsData?.totalPages}
        currentPage={getMessaginglogsData?.currentPage}
      />
    </div>
  );
}
