import { useEffect, useRef } from "react";
import moment from "moment";
import "bootstrap-daterangepicker/daterangepicker.css";

const DatePicker = ({
  onChange,
  value,
  className,
  style,
  mode = "date", // "date", "time", "datetime"
}) => {
  const inputRef = useRef(null);

  useEffect(() => {
    const $ = window.jQuery;

    if ($ && $.fn.daterangepicker) {
      const picker = $(inputRef.current);

      picker.daterangepicker(
        {
          singleDatePicker: true,
          timePicker: mode === "time" || mode === "datetime",
          timePicker24Hour: true,
          timePickerSeconds: false,
          autoUpdateInput: false,
          showDropdowns: true,
          locale: {
            cancelLabel: "Clear",
            format:
              mode === "date"
                ? "MM/DD/YYYY"
                : mode === "time"
                ? "HH:mm"
                : "MM/DD/YYYY HH:mm",
          },
        },
        function (chosenDate) {
          let finalDate = chosenDate;

          // ✅ datetime case: agar user sirf date select kare (time = 00:00), to current time use karo
          if (mode === "datetime") {
            const pickedTime = chosenDate.format("HH:mm");
            if (pickedTime === "00:00") {
              const now = moment();
              finalDate = moment(chosenDate)
                .set("hour", now.hour())
                .set("minute", now.minute());
            }
          }

          const formatted =
            mode === "date"
              ? finalDate.format("MM/DD/YYYY")
              : mode === "time"
              ? finalDate.format("HH:mm")
              : finalDate.format("MM/DD/YYYY HH:mm");

          picker.val(formatted);
          onChange(formatted);
        }
      );

      // ✅ Agar value di gayi hai → wahi set karo
      if (value) {
        const mVal = moment(value, ["MM/DD/YYYY", "HH:mm", "MM/DD/YYYY HH:mm"]);
        if (mVal.isValid()) {
          picker.val(mVal.format(picker.data("daterangepicker").locale.format));
          picker.data("daterangepicker").setStartDate(mVal);
          picker.data("daterangepicker").setEndDate(mVal);
        }
      } else {
        picker.val(""); // default empty
      }

      // Clear on cancel
      picker.on("cancel.daterangepicker", function () {
        picker.val("");
        onChange("");
      });

      return () => {
        picker.data("daterangepicker")?.remove();
      };
    } else {
      console.error("Bootstrap DateRangePicker is not loaded properly.");
    }
  }, [onChange, value, mode]);

  return (
    <input
      type="text"
      ref={inputRef}
      className={className || "form-control"}
      style={style}
      placeholder={
        mode === "date"
          ? "Select Date"
          : mode === "time"
          ? "Select Time"
          : "Select Date & Time"
      }
      onKeyDown={(e) => {
        setTimeout(() => {
          if (inputRef.current?.value === "") {
            onChange("");
          }
        }, 0);
      }}
    />
  );
};

export default DatePicker;
