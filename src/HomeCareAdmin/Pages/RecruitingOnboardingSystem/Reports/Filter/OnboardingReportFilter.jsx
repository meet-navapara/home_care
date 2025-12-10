import React from "react";
// import { DatePicker } from "antd";
// const {RangePicker} = DatePicker;






export default function OnboardingReportFilter() {
  return (
    <>

      <div className="row mt-2 gy-1 align-items-center">
        <div className="col-xl-2 col-sm-6">
          <label className="mb-0" htmlFor="inp-ext">
            Date
          </label>
          {/* <RangePicker  className="!text-sm !py-[3px] px-[5px]  rounded-[4px]" placeholder={['02/13/2025', '02/13/2025']}></RangePicker> */}
        </div>
        <div className="col-xl-2 col-sm-6">
          <label className="mb-0" htmlFor="inp-ext">
            Days
          </label>
          <select
            className="form-select form-select-sm"
            aria-label="Default select example"
          >
            <option>Select</option>
            <option>Today</option>
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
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
              type="submit"
              className="btn btn-sm fs-13 btn-danger btn-danger-new"
            >
              Reset
            </button>
          </div>
        </div>
        <div className="col-auto ms-auto pt-3">
          <button className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding">
            <i className="bx bx-export me-1" />
            Export
          </button>
        </div>
      </div>
    </>
  )
}

