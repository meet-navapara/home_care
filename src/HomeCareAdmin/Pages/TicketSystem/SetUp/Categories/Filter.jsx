/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";

const Filter = ({
  setFilters,
  filters,
  setSearchParams,

  getCategoriesData,
}) => {
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  // Update filter state
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  const handleFilterSubmit = async (e) => {
    e.preventDefault();

    const newParams = {};
    Object.keys(filters).forEach((key) => {
      const value = filters[key];
      if (value) {
        newParams[key] = value;
      }
    });

    await setSearchParams(newParams);

    getCategoriesData(newParams);
  };

  const handleReset = () => {
    const reset = { CategoryName: "", Status: "" };
    setFilters(reset);
    setSearchParams({});
    getCategoriesData(reset);
  };

  useEffect(() => {
    if (Object.values(filters).some((value) => value)) {
      setIsAccordionOpen(true);
    } else {
      setIsAccordionOpen(false);
    }
  }, [filters]);
  return (
    <>
      <div className="mt-1">
        <div className="card mt-3 mb-3">
          <div
            className="card-body accordion accordion-flush p-0"
            id="accordionFlushExample"
          >
            <div className="accordion-item">
              <div className="accordion-header" id="flush-heading1">
                <button
                  className={`accordion-button ${
                    isAccordionOpen ? "" : "collapsed"
                  }  pading-filter-heading border`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#flush-collapse1"
                  aria-expanded="false"
                  aria-controls="flush-collapse1"
                >
                  <h5 className="mb-0 font-medium"> Filter</h5>
                </button>
              </div>
              <div
                id="flush-collapse1"
                className={`accordion-collapse collapse visible ${
                  isAccordionOpen ? "show" : ""
                }`}
                aria-labelledby="flush-heading2"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body">
                  <div className="row gy-2">
                    <div className="col-xxl-4 col-md-6">
                      <div>
                        <label htmlFor="basiInput" className="mb-0 form-label">
                          Category
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm w-100"
                          id="basiInput"
                          name="CategoryName"
                          maxLength={100}
                          value={filters.CategoryName}
                          onChange={handleFilterChange}
                        />
                      </div>
                    </div>
                    <div className="col-xxl-4 col-md-6">
                      <div>
                        <div className="form-select-new">
                          <label htmlFor="true" className="mb-0 form-label">
                            Select Status
                          </label>
                          <select
                            className="form-select form-select-sm"
                            name="Status"
                            value={filters.Status}
                            onChange={handleFilterChange}
                          >
                            <option value="">Select Status</option>
                            <option value={true}>Active</option>
                            <option value={false}>Inactive</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-md-6">
                      <div className="mt-3">
                        <button
                          type="submit"
                          className="btn btn-primary btn-primary-new btn-sm fs-13 me-2"
                          onClick={handleFilterSubmit}
                        >
                          Filter
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-danger-new btn-sm fs-13"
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
    </>
  );
};

export default Filter;
