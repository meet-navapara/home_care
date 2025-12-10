import { useEffect, useRef } from "react";
import moment from "moment";
import "bootstrap-daterangepicker/daterangepicker.css";

const WeekPicker = ({ onChange, value, className }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    const $ = window.jQuery;
    if (!$ || !$.fn.daterangepicker) return;

    const picker = $(inputRef.current);

    picker.daterangepicker({
      autoApply: true,
      autoUpdateInput: false,
      singleDatePicker: true,
      showDropdowns: true,
      locale: {
        format: "MM/DD/YYYY",
      },
    });

    // ✅ Har click pe Saturday–Friday week select karo
    picker.on("apply.daterangepicker", function (e, drp) {
      const clicked = moment(drp.startDate);

      // 🔹 Week start = pichhla (ya same) Saturday
      let weekStart = clicked.clone().day(6); // Saturday (0=Sun, 6=Sat)

      if (weekStart.isAfter(clicked, "day")) {
        weekStart = weekStart.subtract(7, "days");
      }

      // 🔹 Week end = Friday (Saturday + 6 din)
      const weekEnd = weekStart.clone().add(6, "days");

      // Daterangepicker ke start/end ko override karo
      drp.setStartDate(weekStart);
      drp.setEndDate(weekEnd);

      // Input value set karo
      const display = `${weekStart.format("MM/DD/YYYY")} - ${weekEnd.format(
        "MM/DD/YYYY"
      )}`;
      picker.val(display);

      // Parent ko dates bhejo
      onChange?.({
        startDate: weekStart.format("MM/DD/YYYY"),
        endDate: weekEnd.format("MM/DD/YYYY"),
      });
    });

    return () => picker.data("daterangepicker")?.remove();
  }, [onChange]);

  return (
    <input
      type="text"
      ref={inputRef}
      value={value || ""}
      className={className || "form-control"}
      placeholder="Select Week"
      readOnly
    />
  );
};

export default WeekPicker;
