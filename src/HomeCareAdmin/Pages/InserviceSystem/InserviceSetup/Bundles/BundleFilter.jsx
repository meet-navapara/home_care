import React from "react";

import { useForm } from "react-hook-form";
import DateRangePicker from "../../../../../Utility/DatePicker/DateRangePicker";

const BundleFilter = () => {
  const { setValue, watch } = useForm({});
  return (
    <div className="card mb-2">
      <div className="card-body accordion accordion-flush sm-pad p-0 filter-block-list">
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
            <div className="accordion-body">
              <div className="row gy-1">
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label className="form-label mb-0">Bundle Start Date</label>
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
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label className="form-label mb-0">Bundle Id</label>
                  <input
                    className="form-control form-control-sm w-100 w-100"
                    type="text"
                    name=""
                  />
                </div>
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label className="form-label mb-0">Discipline </label>
                  <select
                    id="sdiscipline"
                    name="sdiscipline"
                    className="form-select form-select pb-[3px] pt-[3px]"
                  >
                    <option value={-1} selected>
                      ALL
                    </option>
                  </select>
                </div>
                <div className="col-xl-2 col-sm-6 mb-1">
                  <label className="form-label mb-0">Bundle Title</label>
                  <input
                    className="form-control form-control-sm w-100 w-100"
                    type="text"
                    name=""
                  />
                </div>
                <div className="col-xl-2  col-sm-6  mb-1 form-select-new">
                  <label className="mb-0" htmlFor="category">
                    Active
                  </label>
                  <select
                    id="sempstatus"
                    name="sempstatus"
                    className="form-select form-select pb-[3px] pt-[3px]"
                  >
                    <option value={-1} selected>
                      All
                    </option>
                    <option value="Active" selected>
                      {" "}
                      Active
                    </option>
                    <option value="Hold">Yes</option>
                    <option value="Inactive"> No</option>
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

export default BundleFilter;
