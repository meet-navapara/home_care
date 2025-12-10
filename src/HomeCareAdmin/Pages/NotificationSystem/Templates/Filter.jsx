import React from "react";
import { isWithinWordLimit } from "../../../../Utility/WordLimit/WordLimit";

const Filter = ({ filters, onFilterChange, onApply, onReset }) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const wordLimits = {
      TemplateName: 10,
      TemplateMessage: 100,
    };
    const limit = wordLimits[name] || 10;
    if (isWithinWordLimit(value, limit)) {
      onFilterChange(name, value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onApply();
  };

  const handleReset = () => {
    onReset();
  };

  return (
    <div className="card mb-3 mt-3">
      <div
        className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
        id="accordionFlushExample"
      >
        <div className="accordion-item ">
          <div className="accordion-header" id="flush-heading1">
            <button
              className="accordion-button collapsed pading-filter-heading border"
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
            className="accordion-collapse visible collapse"
            aria-labelledby="flush-heading2"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body digital-card-row">
              <form onSubmit={handleSubmit}>
                <div className="row gy-1">
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="name">
                      Name
                    </label>
                    <input
                      type="text"
                      name="TemplateName"
                      className="form-control form-control-sm w-100"
                      value={filters.TemplateName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="message">
                      Message
                    </label>
                    <input
                      type="text"
                      name="TemplateMessage"
                      className="form-control form-control-sm w-100"
                      value={filters.TemplateMessage}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="form-label mb-0">Unicode</label>
                    <select
                      name="Unicode"
                      className="form-select form-select-sm w-100"
                      value={filters.Unicode}
                      onChange={handleInputChange}
                    >
                      <option value="">All</option>
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  </div>
                  <div className="col-xl-auto col-sm-6">
                    <div className="pt-18">
                      <button
                        type="submit"
                        className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                      >
                        Filter
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm fs-13 btn-danger btn-danger-new"
                        onClick={handleReset}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;
