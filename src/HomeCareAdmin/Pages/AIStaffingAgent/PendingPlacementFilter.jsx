import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

export default function PendingPlacementFilter({ fetchLogs }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);

  const defaultValues = {
    tab: queryParams.get("tab") || "message-logs",
    Page: queryParams.get("Page") || 1,
    Patient: queryParams.get("Patient") || "",
    Caregiver: queryParams.get("Caregiver") || "",
    ShiftFrom: queryParams.get("ShiftFrom") || "",
    ShiftTo: queryParams.get("ShiftTo") || "",
    Status: queryParams.get("Status") || "",
  };

  const { register, handleSubmit, reset } = useForm({
    defaultValues,
  });

  const onSubmit = (values) => {
    const params = new URLSearchParams();

    Object.entries(values).forEach(([key, value]) => {
      if (value && key !== "tab") {
        params.set(key, value);
      }
    });

    params.set("tab", values.tab || "message-logs");
    navigate(`?${params.toString()}`);

    const { tab, ...filtersWithoutTab } = values;
    if (typeof fetchLogs === "function") {
      fetchLogs(filtersWithoutTab); // ⬅️ ab ye chalega
    }
  };

  const handleReset = () => {
    const tab = queryParams.get("tab") || "message-logs";
    reset({
      Caregiver: "",
      Patient: "",
      ShiftFrom: "",
      ShiftTo: "",
      Status: "",
      tab,
      Page: 1,
    });
    navigate(`?tab=${tab}`);
    if (typeof fetchLogs === "function") {
      fetchLogs(); // reset pe bhi API call
    }
  };

  const isAnyFilterApplied = Array.from(queryParams.entries()).some(
    ([key, value]) =>
      key !== "tab" && key !== "Page" && value !== null && value !== ""
  );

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
                  <div className="col-xxl-3 col-md-6">
                    <label htmlFor="patientSearch" className="form-label mb-0">
                      Search Patients
                    </label>
                    <input
                      type="text"
                      id="patientSearch"
                      {...register("Patient")}
                      className="form-control form-control-sm"
                      placeholder="Search by Patient"
                    />
                  </div>
                  <div className="col-xxl-3 col-md-6">
                    <label
                      htmlFor="caregiverSearch"
                      className="form-label mb-0"
                    >
                      Search Caregiver
                    </label>
                    <input
                      type="text"
                      id="caregiverSearch"
                      {...register("Caregiver")}
                      className="form-control form-control-sm"
                      placeholder="Search by Caregiver"
                    />
                  </div>
                  <div className="col-xxl-3 col-md-6">
                    <label htmlFor="ShiftFrom" className="form-label mb-0">
                      Shift Request from
                    </label>
                    <input
                      type="date"
                      id="ShiftFrom"
                      {...register("ShiftFrom")}
                      className="form-control form-control-sm"
                    />
                  </div>
                  <div className="col-xxl-3 col-md-6">
                    <label htmlFor="ShiftTo" className="form-label mb-0">
                      Shift Request to
                    </label>
                    <input
                      type="date"
                      id="ShiftTo"
                      {...register("ShiftTo")}
                      className="form-control form-control-sm"
                    />
                  </div>
                  <div className="col-xxl-3 col-md-6">
                    <label className="form-label mb-0">Status</label>
                    <select
                      className="form-select form-select-sm"
                      {...register("Status")}
                    >
                      <option value="">Select</option>
                      <option value="Pending">Pending</option>
                      <option value="Assigned">Assigned</option>
                      <option value="Assigned to someone else">
                        Assigned to someone else
                      </option>
                    </select>
                  </div>
                  <div className="col-xxl-2 d-flex align-items-end col-md-6">
                    <div className="d-flex gap-1">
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
