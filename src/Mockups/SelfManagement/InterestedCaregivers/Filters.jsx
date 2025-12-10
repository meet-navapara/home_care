import React from "react";
import DateRangePicker from "../../../Utility/DatePicker/DateRangePicker";

export default function Filters() {
  return (
    <>
      <div className="card mt-3 mb-2">
        <div
          className="card-body accordion accordion-flush p-0 filter-block-list"
          id="accordionFlushExample"
        >
          <div className="accordion-item">
            <div className="accordion-header" id="flush-heading1">
              <button
                className={`accordion-button pading-filter-heading collapsed`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapse1"
             
              >
                <h5 className="mb-0">Filter</h5>
              </button>
            </div>
            <div
              id="flush-collapse1"
              className={`accordion-collapse collapse  visible `}
              aria-labelledby="flush-heading2"
              data-bs-parent="#accordionFlushExample"
            >
              <div className="accordion-body">
                <div className="row gy-2">
                  <div className="col-xxl-2 col-md-6">
                      <label htmlFor="user" className="form-label mb-0">
                        User
                      </label>
                      <input
                        type="text"
                        name="User"
                        className="form-control form-control-sm w-100 w-100"
                        id="user"
                      />
                  </div>
                   <div className="col-xxl-2 col-md-6">
                      <label htmlFor="blastName" className="form-label mb-0">
                        Blast Name
                      </label>
                      <input
                        type="text"
                        name="FirstName"
                        className="form-control form-control-sm w-100 w-100"
                        id="blastName"
                      />
                  </div>
                  <div className="col-xxl-2 col-md-6">
                      <label htmlFor="blastMessage" className="form-label mb-0">
                        Blast Message	
                      </label>
                      <input
                        type="text"
                        name="FirstName"
                        className="form-control form-control-sm w-100 w-100"
                        id="blastMessage"
                      />
                  </div>
                    <div className="col-xxl-2 col-md-6">
                      <label htmlFor="time" className="form-label mb-0">
                        Time	
                      </label>
                      <input
                        type="time"
                        name="FirstName"
                        className="form-control form-control-sm w-100 w-100"
                        id="time"
                      />
                  </div>
                    <div className="col-xxl-auto">
                      <label htmlFor="blastMessage" className="form-label mb-0">
                        Number of Caregivers	
                      </label>
                      <input
                        type="number"
                        name="FirstName"
                        className="form-control form-control-sm w-100 w-100"
                        id="blastMessage"
                      />
                  </div>
                  {/* <div className="col-xxl-2 col-md-6">
                    <div>
                      <label htmlFor="basiInput" className="form-label mb-0">
                        Select Date Range
                      </label>
                      <DateRangePicker
                        className={"form-control form-control-sm w-100 w-100"}
                      />
                    </div>
                  </div> */}

                  <div className="col-xxl-2 flex items-end col-md-6">
                    <div className="pt-lg-mn-15 flex gap-1">
                      <button
                        type="button"
                        className="btn btn-primary btn-primary-new btn-sm fs-13"
                        //   onClick={() => applyFilters()} // Trigger the API with current filter values
                      >
                        Filter
                      </button>
                      <button
                        type="submit"
                        className="btn btn-sm fs-13 btn-danger btn-danger-new"
                        //   onClick={handleFilterReset}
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
    </>
  );
}
