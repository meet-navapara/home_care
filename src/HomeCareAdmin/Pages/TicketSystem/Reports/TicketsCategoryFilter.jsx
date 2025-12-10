import React from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";

const TicketsCategoryFilter = ({ onFilter, onExport }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const defaultValues = {
    Page: searchParams.get("Page") || 1,
    StartDate: searchParams.get("StartDate") || "",
    EndDate: searchParams.get("EndDate") || "",
  };

  const { handleSubmit, getValues, setValue, watch, reset } = useForm({
    defaultValues,
  });

  const onSubmit = (data) => {
    const filteredParams = {};
    Object.entries(data).forEach(([key, value]) => {
      if (value) filteredParams[key] = value;
    });
    setSearchParams(filteredParams);
    onFilter(filteredParams);
  };

  const handleExport = () => {
    const currentFilters = getValues();
    onExport(currentFilters);
  };

  const handleDateRangeChange = (dates) => {
    const { startDate, endDate } = dates || [];
    if (startDate) {
      setValue("StartDate", startDate);
    } else {
      setValue("StartDate", "");
    }
    if (endDate) {
      setValue("EndDate", endDate);
    } else {
      setValue("EndDate", "");
    }
  };

  const startDate = watch("StartDate");
  const endDate = watch("EndDate");

  const handleReset = (e) => {
    e.preventDefault();
    reset({
      page: 1,
      StartDate: "",
      EndDate: "",
    });
    setSearchParams();
    onFilter({ page: 1 });
  };

  return (
    <>
      <div className="card mt-2">
        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row gy-4">
              <div className="col-xxl-4 col-md-6">
                <div>
                  <label htmlFor="dateRange" className="form-label">
                    Date Range
                  </label>
                  <DateRangePicker
                    onChange={handleDateRangeChange}
                    startDate={startDate || ""}
                    endDate={endDate || ""}
                    selectsRange
                    className="form-control w-full form-control-sm"
                    dateFormat="MM/DD/YYYY"
                  />
                </div>
              </div>

              <div className="col-xxl-4 col-md-6 mt-5">
                <div>
                  <button
                    type="submit"
                    className="btn btn-success btn-success-new green-btn btn-padding me-1"
                  >
                    Filter
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-danger-new red-btn btn-padding me-1"
                    onClick={handleReset}
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-primary-info btn-padding"
                    onClick={handleExport}
                  >
                    Export to Excel
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default TicketsCategoryFilter;
