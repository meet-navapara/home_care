import React, { useState } from "react";
import { DateTimeFromISOString } from "../../../../../Utility/DateTimeFromISOString/DateTimeFromISOString";
import Pagination from "../../../../../Utility/Pagination/Pagination";
import NoDataFound from "../../../../../Utility/NoDataFound/NoDataFound";
import { useSelector } from "react-redux";
import Loader from "../../../../../Utility/Loader/Loader";

export default function RecentCallActivity({
  data,
  getDashboardRecentCallActivityFunc,
}) {
  const recantCallActivityloader = useSelector(
    (state) => state.aiWorkflowAgent?.loading?.GetDashboardRecentCallActivity
  );
  // Filter ke liye states
  const [filters, setFilters] = useState({
    CaregiverName: "",
    CaregiverCode: "",
    ComplianceItem: "",
    Page: 1,
  });

  // Input change handler
  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  // Filter apply
  const handleFilter = () => {
    const updateFilters = { ...filters, Page: 1 };
    getDashboardRecentCallActivityFunc(updateFilters);
  };

  // Reset filter
  const handleReset = () => {
    setFilters({
      CaregiverName: "",
      CaregiverCode: "",
      ComplianceItem: "",
    });
    getDashboardRecentCallActivityFunc({});
  };

  const handlePageChange = (newPage) => {
    setFilters((prevFilter) => {
      const updatedFilters = { ...prevFilter, Page: newPage };
      getDashboardRecentCallActivityFunc(updatedFilters);
      // Update URL with new page
      return updatedFilters;
    });
  };

  return (
    <div className="col-span-1 relative flex flex-col bg-white rounded-lg shadow-lg p-4">
      <div className="">
        <div className="card-header card-header-title">
          <h4 className="mb-2 text-theme-red fw-600">Recent Call Activity</h4>
        </div>
        <div className="mb-2">
          <div
            className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
            id="accordionFlushExample"
          >
            <div className="accordion-item">
              <div className="accordion-header" id="flush-heading1">
                <button
                  className="accordion-button collapsed pading-filter-heading border border-top-0 p-2"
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
                className="accordion-collapse border-end border-bottom border-start visible collapse"
                aria-labelledby="flush-heading2"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body digital-card-row">
                  <div className="row align-items-end gy-1">
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="category">
                        Name
                      </label>
                      <input
                        type="text"
                        name="CaregiverName"
                        value={filters.CaregiverName}
                        onChange={handleChange}
                        className="form-control form-control-sm w-100"
                      />
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">
                        Code
                      </label>
                      <input
                        type="text"
                        name="CaregiverCode"
                        value={filters.CaregiverCode.replace(/[^0-9-]/g, "")}
                        onChange={handleChange}
                        maxLength={11}
                        className="form-control form-control-sm w-100"
                      />
                    </div>
                    <div className="col mb-1">
                      <label className="mb-0" htmlFor="basiInput">
                        Com. item
                      </label>
                      <input
                        type="text"
                        name="ComplianceItem"
                        value={filters.ComplianceItem}
                        onChange={handleChange}
                        className="form-control form-control-sm w-100"
                      />
                    </div>

                    <div className="col-xl-auto flex items-center mb-1 col-sm-6">
                      <div>
                        <button
                          type="button"
                          className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                          onClick={handleFilter}
                        >
                          Filter
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger btn-danger-new fs-13"
                          onClick={handleReset}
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

      <div className="card-body flex flex-col  justify-between">
        <table className="table table-striped table-bordered table-responsive-sm table-sm">
          <thead className="table-light">
            <tr>
              <th>Caregiver Name</th>
              <th>Code</th>
              <th>Compliance Item</th>
              <th>Date & Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {recantCallActivityloader ? (
              <Loader />
            ) : data?.data?.length > 0 ? (
              data?.data?.map((item, index) => (
                <tr key={index}>
                  <td>{item?.CaregiverName || "N/A"}</td>
                  <td>{item?.CaregiverCode || "N/A"}</td>
                  <td>{item?.ComplianceItem || "N/A"}</td>
                  <td>{DateTimeFromISOString(item?.Date) || "N/A"}</td>
                  <td>{item?.Status || "N/A"}</td>
                </tr>
              ))
            ) : (
              <NoDataFound colSpan={4} />
            )}
          </tbody>
        </table>

        <Pagination
          handlePageChange={handlePageChange}
          listingData={data?.data}
          totalResults={data?.total}
          totalPages={data?.totalPages}
          currentPage={data?.currentPage}
        />
      </div>
    </div>
  );
}
