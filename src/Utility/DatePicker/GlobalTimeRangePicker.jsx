import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// import "./globalTimePicker.css"; // Optional: for custom style

const GlobalTimeRangePicker = ({
  startTime,
  endTime,
  onStartTimeChange,
  onEndTimeChange,
  label = "Select Time Range",
  className = "",
}) => {
  return (
    <div className={`global-time-range-picker ${className}`}>
      {label && <label className="form-label text-dark mb-[7px]">{label}</label>}
      <div className="d-flex gap-2 align-items-center">
        <DatePicker
         popperPlacement="bottom-start"
         popperClassName="no-datepicker-margin mt-0"
        selected={startTime}
        onChange={onStartTimeChange}
        showTimeSelect
        showTimeSelectOnly
        timeIntervals={15}
        timeCaption="Start Time"
        dateFormat="h:mm aa"
        className="form-control h-[40px]  "
        placeholderText="Start Time"
        />
        <span className="mx-2">to</span>
        <DatePicker
         popperPlacement="bottom-start"
        popperClassName="no-datepicker-margin mt-0"
          selected={endTime}
          onChange={onEndTimeChange}
          showTimeSelect
          showTimeSelectOnly
          timeIntervals={15}
          timeCaption="End Time"
          dateFormat="h:mm aa"
          className="form-control h-[40px]"
          placeholderText="End Time"
        />
      </div>
    </div>
  );
};

export default GlobalTimeRangePicker;
