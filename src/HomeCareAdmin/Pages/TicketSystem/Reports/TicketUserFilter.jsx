import React from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker"; // assuming yeh tumhara custom picker hai

const TicketUserFilter = ({ onFilter, onExport }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const defaultValues = {
    Name: searchParams.get("Name") || "",
    StartDate: searchParams.get("StartDate") || "",
    EndDate: searchParams.get("EndDate") || "",
    Page: searchParams.get("Page") || 1,
  };

  const { handleSubmit, register, getValues, setValue, watch, reset } = useForm(
    {
      defaultValues,
    }
  );

  const onSubmit = (data) => {
    console.log(data);
    const filteredParams = {};
    Object.entries(data).forEach(([key, value]) => {
      if (key == "Name") {
        filteredParams[key] = value?.trim();
      } else if (value) {
        filteredParams[key] = value;
      }
    });
    console.log(filteredParams);
    setSearchParams(filteredParams);
    onFilter(filteredParams);
  };

  const handleExport = () => {
    const currentFilters = getValues();
    onExport(currentFilters);
  };

  const handleDateRangeChange = (dates) => {
    const { startDate, endDate } = dates || [];
    setValue("StartDate", startDate || "");
    setValue("EndDate", endDate || "");
  };

  const startDate = watch("StartDate");
  const endDate = watch("EndDate");

  const handleReset = (e) => {
    e.preventDefault();
    reset({
      Page: 1,
      StartDate: "",
      EndDate: "",
    });
    setSearchParams({});
    onFilter({ page: 1 });
  };

  return (
    <>
      <div className="card mb-[20px]">
        <div className="card-body">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="row gy-2 align-items-center">
              <div className="col-xxl-3 col-md-6">
                <div>
                  <label htmlFor="basiInput" className="mb-0 form-label">
                    User Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm w-100"
                    {...register("Name")}
                  />
                </div>
              </div>
              <div className="col-xxl-3 col-md-6">
                <label htmlFor="dateRange" className="form-label mb-0 d-block">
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
              <div className="col-xxl-4 col-md-6">
                <div className="pt-xl-mn-15">
                  <button
                    type="submit"
                    className="btn btn-success btn-success-new green-btn btn-padding me-1"
                  >
                    Filter
                  </button>
                  <button
                    type="submit"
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

export default TicketUserFilter;
