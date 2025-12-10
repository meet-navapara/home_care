import React from "react";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";

export default function TimesheetChatTemplatesFilter({
  handleFilterChange,
  listingFilter,
  handleFilterReset,
  fetchTemplates,
  setSearchParams,
}) {
  const applyFilters = async () => {
    const newParams = {};
    console.log(listingFilter);
    Object.keys(listingFilter).forEach((key) => {
      const value = listingFilter[key];
      if (value && Array.isArray(value) && value.length > 0) {
        newParams[key] = value.join(",");
      } else if (value && !Array.isArray(value)) {
        if (key === "StartDate" || key === "EndDate") {
          newParams[key] = moment(value).format("MM/DD/YYYY");
        } else {
          newParams[key] = value;
        }
      }
    });

    console.log(newParams);
    await setSearchParams(newParams);
    console.log(newParams);
    fetchTemplates(newParams);
  };

  return (
    <div>
      <div className="row gy-2">
        {/* 🔍 Search */}
        <div className="col-xl-3 col-md-6">
          <div>
            <label htmlFor="Search" className="form-label mb-0">
              Template Name
            </label>
            <input
              type="text"
              name="TemplateTitle"
              value={listingFilter?.TemplateTitle}
              onChange={handleFilterChange}
              className="form-control form-control-sm w-100"
              id="Search"
            />
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div>
            <label htmlFor="Status" className="form-label mb-0">
              Status
            </label>
            <select
              className="form-select form-select-sm"
              onChange={handleFilterChange}
              value={listingFilter?.StatusFlag}
              name="StatusFlag"
              id=""
            >
              <option value="">Select Status</option>
              <option value={true}>Active</option>
              <option value={false}>InActive</option>
            </select>
          </div>
        </div>

        {/* 🔘 Buttons */}
        <div className="col-xxl-2 flex items-end col-md-6">
          <div className="pt-lg-mn-15 flex gap-1">
            <button
              type="button"
              className="btn btn-primary btn-primary-new btn-sm fs-13"
              onClick={() => applyFilters()}
            >
              Filter
            </button>
            <button
              type="button"
              className="btn btn-sm fs-13 btn-danger btn-danger-new"
              onClick={handleFilterReset}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
