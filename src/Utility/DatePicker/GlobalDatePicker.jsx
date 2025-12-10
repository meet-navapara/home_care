import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";

const GlobalDatePicker = ({
  value,
  onChange,
  name,
  placeholder,
  classData,
}) => {
  const handleDateChange = (date) => {
    onChange(name, moment(date).format("MM/DD/YYYY")); // ✅ Format date like "10/24/1984"
  };

  return (
    <DatePicker
      selected={value ? moment(value, "MM/DD/YYYY").toDate() : ""}
      onChange={handleDateChange}
      dateFormat="MM/dd/yyyy"
      placeholderText={placeholder}
      className={classData}
    />
  );
};

export default GlobalDatePicker;
