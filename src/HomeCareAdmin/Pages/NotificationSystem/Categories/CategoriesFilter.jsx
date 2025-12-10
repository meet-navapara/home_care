import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { isWithinWordLimit } from "../../../../Utility/WordLimit/WordLimit";

const Filter = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const searchParams = new URLSearchParams(location.search);
  const [categoryName, setCategoryName] = useState(
    searchParams.get("CategoryName") || ""
  );
  const [status, setStatus] = useState(searchParams.get("Status") || "");

  const handleFilter = () => {
    const params = new URLSearchParams(location.search);
    categoryName
      ? params.set("CategoryName", categoryName)
      : params.delete("CategoryName");
    status ? params.set("Status", status) : params.delete("Status");
    params.set("Page", 1);
    navigate(`?${params.toString()}`);
  };

  const handleReset = () => {
    setCategoryName("");
    setStatus("");
    navigate(`/admin/notification-system/category`);
  };

  return (
    <div className="card mt-3 mb-2">
      <div
        className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
        id="accordionFlushExample"
      >
        <div className="accordion-item">
          <div className="accordion-header" id="flush-heading1">
            <button
              className={`accordion-button pading-filter-heading`}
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
            className={`accordion-collapse collapse visible `}
            aria-labelledby="flush-heading2"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body digital-card-row">
              <div className="row gy-2">
                <div className="col-xxl-4 col-md-6">
                  <div>
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Category
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm w-100 w-100"
                      name="CategoryName"
                      value={categoryName}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (isWithinWordLimit(val, 100)) {
                          setCategoryName(val);
                        }
                      }}
                    />
                  </div>
                </div>
                <div className="col-xxl-4 col-md-6">
                  <div>
                    <label htmlFor="true" className="form-label mb-0">
                      Status
                    </label>
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                      name="Status"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="">Select...</option>
                      <option value="true">Active</option>
                      <option value="false">In-Active</option>
                    </select>
                  </div>
                </div>
                <div className="col-xxl-2 flex items-end col-md-6">
                  <div className="pt-lg-mn-15 flex gap-1">
                    <button
                      type="button"
                      className="btn btn-primary btn-primary-new btn-sm fs-13"
                      onClick={handleFilter}
                    >
                      Filter
                    </button>
                    <button
                      type="submit"
                      className="btn btn-sm fs-13 btn-danger btn-danger-new"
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
  );
};

export default Filter;
