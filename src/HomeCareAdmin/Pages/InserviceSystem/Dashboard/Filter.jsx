import React, { useState } from "react";
import { useForm } from "react-hook-form";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";

const Filter = () => {
  const { setValue, watch } = useForm({});
  return (
    <div className="card mb-2">
      <div className="card-body accordion accordion-flush sm-pad p-0 filter-block-list">
        <div className="accordion-item ">
          <div className="accordion-header" id="flush-heading1">
            <button
              className="accordion-button p-2 bg-light collapsed pading-filter-heading border"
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
            className="accordion-collapse visible collapse show"
            aria-labelledby="flush-heading2"
            data-bs-parent="#accordionFlushExample"
          >
            <div className="accordion-body">
              <div className="row gy-1">
                <div className="col-xl-3 col-sm-6 mb-1">
                  <label className="form-label mb-0">Start/End Date</label>
                  <DateRangePicker
                    placeholderText="dd/mm/yyyy - dd/mm/yyyy"
                    startDate={watch("CreatedStartDate")}
                    endDate={watch("CreatedEndDate")}
                    onChange={({ startDate, endDate }) => {
                      setValue("CreatedStartDate", startDate);
                      setValue("CreatedEndDate", endDate);
                    }}
                    className="form-control form-control-sm"
                  />
                </div>
                <div className="col-xl-3  col-sm-6  mb-1 form-select-new">
                  <label className="mb-0" htmlFor="category">
                    Bundle Name
                  </label>
                  <select
                    id="sbundleid"
                    name="sbundleid"
                    className="form-select form-select pb-[3px] pt-[3px]"
                  >
                    <option value={-1} selected>
                      ALL
                    </option>
                  </select>
                </div>
                <div className="col-xl-3  col-sm-6  mb-1 form-select-new">
                  <label className="mb-0" htmlFor="category">
                    Video Title
                  </label>
                  <select
                    id="svideoid"
                    name="svideoid"
                    className="form-select form-select pb-[3px] pt-[3px]"
                  >
                    <option value={-1} selected>
                      All
                    </option>
                  </select>
                </div>
                <div className="col-xl-auto col-sm-6">
                  <div className="mt-3">
                    <button
                      type="submit"
                      className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                    >
                      {" "}
                      Filter
                    </button>
                    <button
                      type="submit"
                      className="btn btn-sm fs-13 btn-danger btn-danger-new"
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
