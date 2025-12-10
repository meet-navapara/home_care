import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useLocation } from "react-router-dom";

export default function Filters({ fetchLogs }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);

  const defaultValues = {
    tab: queryParams.get("tab") || "message-logs",
    Page: queryParams.get("Page") || 1,
    User: queryParams.get("User") || "",
    BlastMessage: queryParams.get("BlastMessage") || "",
    Time: queryParams.get("Time") || "",
    NumberOfCaregivers: queryParams.get("NumberOfCaregivers") || "",
  };

  const { register, handleSubmit, reset, watch } = useForm({
    defaultValues,
  });

  const onSubmit = (values) => {
    const params = new URLSearchParams();

    Object.entries(values).forEach(([key, value]) => {
      if (value && key !== "tab") params.set(key, value);
    });

    // tab always stays
    params.set("tab", values.tab || "message-logs");

    navigate(`?${params.toString()}`);

  // 👉 fetchLogs me tab NA bhejo
  const { tab, ...filtersWithoutTab } = values;
  fetchLogs(filtersWithoutTab);
  };

  const handleReset = () => {
    const tab = queryParams.get("tab") || "message-logs";

    reset({
      User: "",
      BlastMessage: "",
      Time: "",
      NumberOfCaregivers: "",
      tab,
    });

    navigate(`?tab=${tab}`);
    fetchLogs();
  };

  // Accordion open if any filter applied
  const isAnyFilterApplied = [...queryParams.keys()].length > 0;

  return (
    <div className="card mt-3 mb-2">
      <div
        className="card-body accordion accordion-flush p-0"
        id="accordionFlushExample"
      >
        <div className="accordion-item">
          <div className="accordion-header" id="flush-heading1">
            <button
              className={`accordion-button pading-filter-heading ${
                isAnyFilterApplied ? "" : "collapsed"
              }`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapse1"
            >
              <h5 className="mb-0">Filter</h5>
            </button>
          </div>

          <div
            id="flush-collapse1"
            className={`accordion-collapse collapse visible ${
              isAnyFilterApplied ? "show" : ""
            }`}
          >
            <div className="accordion-body">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="row gy-2">
                  <div className="col-xxl-2 col-md-6">
                    <label htmlFor="user" className="form-label mb-0">
                      User
                    </label>
                    <input
                      type="text"
                      id="user"
                      {...register("User")}
                      className="form-control form-control-sm"
                    />
                  </div>

                  <div className="col-xxl-2 col-md-6">
                    <label htmlFor="blastMessage" className="form-label mb-0">
                      Blast Message
                    </label>
                    <input
                      type="text"
                      id="blastMessage"
                      {...register("BlastMessage")}
                      className="form-control form-control-sm"
                    />
                  </div>

                  <div className="col-xxl-2 col-md-6">
                    <label htmlFor="time" className="form-label mb-0">
                      Time
                    </label>
                    <input
                      type="time"
                      id="time"
                      {...register("Time")}
                      className="form-control form-control-sm"
                    />
                  </div>

                  <div className="col-xxl-auto">
                    <label
                      htmlFor="NumberOfCaregivers"
                      className="form-label mb-0"
                    >
                      Number of Caregivers
                    </label>
                    <input
                      type="number"
                      id="NumberOfCaregivers"
                      {...register("NumberOfCaregivers")}
                      className="form-control form-control-sm"
                    />
                  </div>

                  <div className="col-xxl-2 d-flex align-items-end col-md-6">
                    <div className="flex gap-1">
                      <button
                        type="submit"
                        className="btn btn-primary btn-sm fs-13"
                      >
                        Filter
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm fs-13"
                        onClick={handleReset}
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
