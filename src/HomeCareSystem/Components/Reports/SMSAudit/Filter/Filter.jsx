import React, { useEffect, useRef, useState } from "react";
import DateRangePicker from "../../../../../Utility/DatePicker/DateRangePicker";

export default function Filter({ searchParams, setSearchParams, filterData }) {
  const formRef = useRef(null);

  const [filterValues, setFilterValues] = useState({
    Module: "",
    OrganizationName: "",
    Provider: "",
    StartDate: "",
    EndDate: "",
  });

  // Sync state with searchParams on mount
  useEffect(() => {
    setFilterValues({
      Module: searchParams.get("Module") || "",
      OrganizationName: searchParams.get("OrganizationName") || "",
      Provider: searchParams.get("Provider") || "",
      StartDate: searchParams.get("StartDate") || "",
      EndDate: searchParams.get("EndDate") || "",
    });
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilterValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleDateRangeChange = ({ startDate, endDate }) => {
    setFilterValues({
      ...filterValues,
      StartDate: startDate,
      EndDate: endDate,
    });
  };

  const handleFilter = (e) => {
    e.preventDefault();
    const params = {};

    for (let key in filterValues) {
      if (filterValues[key].trim() !== "") {
        params[key] = filterValues[key];
      }
    }
    // ReviewNotes :- P2- We can merge below methods, validate and fix
    setSearchParams(params);
  };

  const handleReset = () => {
    formRef.current.reset();
    setFilterValues({
      Module: "",
      OrganizationName: "",
      Provider: "",
      StartDate: "",
      EndDate: "",
    });
    setSearchParams({});
  };

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const hasAnyParams = Array.from(searchParams.values()).some((val) => val);
    setIsFilterOpen(hasAnyParams);
  }, [searchParams]);

  return (
    <div className="mt-20">
      <div className="row">
        <div className="col-12">
          <div className="card mb-3">
            <div className="card-body p-0">
              <div className="accordion accordion-flush border p-0 filter-block-list">
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button ${
                        isFilterOpen ? "" : "collapsed"
                      } pading-filter-heading`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapseOne"
                      aria-expanded="false"
                      aria-controls="flush-collapseOne"
                    >
                      <h5 className="mb-0">Filter</h5>
                    </button>
                  </h2>

                  <div
                    id="flush-collapseOne"
                    className={`accordion-collapse collapse visible ${
                      isFilterOpen ? "show" : ""
                    }`}
                  >
                    <div className="accordion-body">
                      <form onSubmit={handleFilter} ref={formRef}>
                        <div className="row gy-1">
                          <div className="col-xl-2 col-sm-6 mb-2">
                            <label className="mb-0">Organization Name</label>
                            <select
                              name="OrganizationName"
                              className="form-select form-select-sm"
                              value={filterValues.OrganizationName}
                              onChange={handleChange}
                            >
                              <option value="">Select</option>
                              {filterData?.organizations?.map((item, i) => (
                                <option key={i} value={item.id}>
                                  {item.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-xl-2 col-sm-6 mb-2">
                            <label className="mb-0">API Provider</label>
                            <select
                              name="Provider"
                              className="form-select form-select-sm"
                              value={filterValues.Provider}
                              onChange={handleChange}
                            >
                              <option value="">Select</option>
                              {filterData?.providers?.map((item, i) => (
                                <option key={i} value={item.provider}>
                                  {item.provider}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0">System Module</label>
                            <select
                              name="Module"
                              className="form-select form-select-sm"
                              value={filterValues.Module}
                              onChange={handleChange}
                            >
                              <option value="">Select</option>
                              {filterData?.modules?.map((item, i) => (
                                <option key={i} value={item.id}>
                                  {item.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="col-xl-2 col-sm-6 mb-2">
                            <label className="mb-0">Date Range</label>
                            <DateRangePicker
                              onChange={handleDateRangeChange}
                              startDate={filterValues.StartDate}
                              endDate={filterValues.EndDate}
                              selectsRange
                              className="form-control w-full form-control-sm"
                              dateFormat="MM/DD/YYYY"
                            />
                            {/* <input
                              type="text"
                              name="Cost"
                              className="form-control form-control-sm"
                              placeholder="Cost"
                              value={filterValues.Cost}
                              onChange={handleChange}
                            /> */}
                          </div>

                          <div className="col-xl-2 align-self-center pt-2">
                            <button
                              type="submit"
                              className="btn btn-primary btn-primary-new btn-sm me-2"
                            >
                              Filter
                            </button>
                            <button
                              type="button"
                              onClick={handleReset}
                              className="btn btn-sm btn-danger btn-danger-new"
                            >
                              Reset
                            </button>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
