import { useEffect, useRef } from "react";
import moment from "moment"; // Import moment.js
import "bootstrap-daterangepicker/daterangepicker.css";

const DateRangePicker = ({
  onChange,
  startDate,
  endDate,
  className,
  style,
  type,
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    const $ = window.jQuery;

    if ($ && $.fn.daterangepicker) {
      const picker = $(inputRef.current);

      picker.daterangepicker({
        autoUpdateInput: false,
        showDropdowns: true,
        locale: {
          cancelLabel: "Clear",
          format: "MM/DD/YYYY",
        },
        startDate: startDate ? moment(startDate, "MM/DD/YYYY") : moment(),
        endDate: endDate ? moment(endDate, "MM/DD/YYYY") : moment(),
        maxDate: type === "maxDate" ? moment().subtract(1, "days") : "",
        ranges:
          type === "maxDate"
            ? {
                Yesterday: [
                  moment().subtract(1, "days"),
                  moment().subtract(1, "days"),
                ],
                "Last 7 Days": [
                  moment().subtract(7, "days"),
                  moment().subtract(1, "days"),
                ],
                "Last 30 Days": [
                  moment().subtract(30, "days"),
                  moment().subtract(1, "days"),
                ],
                "This Month": [
                  moment().startOf("month"),
                  moment().subtract(1, "days"),
                ],
                "Last Month": [
                  moment().subtract(1, "month").startOf("month"),
                  moment().subtract(1, "month").endOf("month"),
                ],
              }
            : {
                Today: [moment(), moment()],
                Yesterday: [
                  moment().subtract(1, "days"),
                  moment().subtract(1, "days"),
                ],
                "Last 7 Days": [moment().subtract(6, "days"), moment()],
                "Last 30 Days": [moment().subtract(29, "days"), moment()],
                "This Month": [
                  moment().startOf("month"),
                  moment().endOf("month"),
                ],
                "Last Month": [
                  moment().subtract(1, "month").startOf("month"),
                  moment().subtract(1, "month").endOf("month"),
                ],
              },
      });

      // ✅ Force update on apply even if same dates selected
      picker.on("apply.daterangepicker", function (ev, pickerInstance) {
        const start = pickerInstance.startDate.format("MM/DD/YYYY");
        const end = pickerInstance.endDate.format("MM/DD/YYYY");
        picker.val(`${start} - ${end}`);
        onChange({ startDate: start, endDate: end });
      });

      // ✅ Clear on cancel
      picker.on("cancel.daterangepicker", function () {
        picker.val("");
        onChange({ startDate: "", endDate: "" });
      });

      // ✅ Set initial input value if dates exist
      if (startDate && endDate) {
        picker.val(
          `${moment(startDate, "MM/DD/YYYY").format("MM/DD/YYYY")} - ${moment(
            endDate,
            "MM/DD/YYYY"
          ).format("MM/DD/YYYY")}`
        );
      } else {
        picker.val("");
      }

      return () => {
        picker.data("daterangepicker")?.remove();
      };
    } else {
      console.error("Bootstrap DateRangePicker is not loaded properly.");
    }
  }, [onChange, startDate, endDate]);

  return (
    <input
      type="text"
      ref={inputRef}
      className={className || "form-control"}
      placeholder=""
      onKeyDown={(e) => {
        // If backspace/delete clears the value, also reset filter
        setTimeout(() => {
          if (inputRef.current?.value === "") {
            onChange({ startDate: "", endDate: "" });
          }
        }, 0);
      }}
    />
  );
};

export default DateRangePicker;
