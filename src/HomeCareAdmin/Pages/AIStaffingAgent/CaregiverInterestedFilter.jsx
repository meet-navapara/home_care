import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";

export default function CaregiverInterestedFilter({ fetchLogs }) {
  const navigate = useNavigate();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);

  const defaultValues = {
    tab: queryParams.get("tab") || "message-logs",
    Page: queryParams.get("Page") || 1,
    Caregiver: queryParams.get("Caregiver") || "",
    DateFrom: queryParams.get("DateFrom") || "",
    DateTo: queryParams.get("DateTo") || "",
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
      fetchLogs(filtersWithoutTab);
    }
  };

  const handleReset = () => {
    const tab = queryParams.get("tab") || "message-logs";
    reset({
      Caregiver: "",
      DateFrom: "",
      DateTo: "",
      tab,
      Page: 1,
    });
    navigate(`?tab=${tab}`);
    if (typeof fetchLogs === "function") {
      fetchLogs();
    }
  };
  const isAnyFilterApplied = Array.from(queryParams.entries()).some(
    ([key, value]) =>
      key !== "tab" && key !== "Page" && value !== null && value !== ""
  );

  return (
    <>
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
                      <label htmlFor="userSearch" className="form-label mb-0">
                        Search Caregiver
                      </label>
                      <input
                        type="text"
                        id="userSearch"
                        {...register("Caregiver")}
                        className="form-control form-control-sm"
                        placeholder="Search by caregiver"
                      />
                    </div>
                    <div className="col-xxl-2 col-md-6">
                      <label htmlFor="dateFrom" className="form-label mb-0">
                        Date from
                      </label>
                      <input
                        type="date"
                        id="dateFrom"
                        {...register("DateFrom")}
                        className="form-control form-control-sm"
                      />
                    </div>
                    <div className="col-xxl-2 col-md-6">
                      <label htmlFor="dateTo" className="form-label mb-0">
                        Date to
                      </label>
                      <input
                        type="date"
                        id="dateTo"
                        {...register("DateTo")}
                        className="form-control form-control-sm"
                      />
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
    </>
  );
}
