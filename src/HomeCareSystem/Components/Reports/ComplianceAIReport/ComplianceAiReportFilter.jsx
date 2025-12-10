import { useDispatch, useSelector } from "react-redux";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";
import Select from "react-select";
import { GetAgencyFilterDropdown } from "../../../../Redux/Thunks/ReportsThunks/ComplianceAiThunk";

export default function ComplianceAiReportFilter({
  filters,
  setFilters,
  onFilter,
  onReset,
}) {
  const dispatch = useDispatch();
  const agencyList = useSelector(
    (state) => state?.complianceAiReport?.Get_Agency_Filter_Dropdown || []
  );

  const options = agencyList.map((agency) => ({
    value: agency.Name,
    label: agency.Name,
  }));

  const selectedOption =
    options.find((option) => option.value == filters.organizationName) || null;

  return (
    <>
      <div className="mt-[20px] z-10 relative">
        <div className="row">
          <div className="col-12">
            <div className="card mb-3">
              <div className="card-body p-0">
                <div
                  className="accordion accordion-flush border p-0 filter-block-list"
                  id="accordionFlushExample"
                >
                  <div className="accordion-item">
                    <h2 className="accordion-header">
                      <button
                        className="accordion-button collapsed pading-filter-heading"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#flush-collapseOne"
                        aria-expanded="false"
                        aria-controls="flush-collapseOne"
                      >
                        <h5 className="mb-0">Filter</h5>
                      </button>
                    </h2>
                    <div
                      id="flush-collapseOne"
                      className="accordion-collapse visible collapse"
                      data-bs-parent="#accordionFlushExample"
                    >
                      <div className="accordion-body">
                        <div className="row gy-1">
                          <div className="col-xl-3 col-sm-6 mb-2">
                            <label className="mb-0">Agency</label>
                            <Select
                              options={options}
                              value={selectedOption}
                              onMenuOpen={() => {
                                dispatch(GetAgencyFilterDropdown());
                              }}
                              onChange={(selected) => {
                                setFilters((f) => ({
                                  ...f,
                                  organizationName: selected
                                    ? selected.value
                                    : "",
                                }));
                              }}
                              isClearable
                              placeholder="Select agency"
                              classNamePrefix="react-select"
                            />
                          </div>
                          {/* <div className="col-xl-3 col-sm-6 mb-2">
                            <label className="mb-0">From Date</label>
                            <DateRangePicker
                              startDate={filters.purchedAtStart}
                              endDate={filters.purchedAtEnd}
                              onChange={({ startDate, endDate }) => {
                                setFilters((f) => ({
                                  ...f,
                                  purchedAtStart: startDate,
                                  purchedAtEnd: endDate,
                                }));
                              }}
                              className={"form-control-sm form-control"}
                            />
                          </div> */}
                          <div className="col-xl-auto col-sm-6">
                            <div className="pt-lg-mn-15 flex gap-1">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm-new"
                                onClick={onFilter}
                              >
                                Filter
                              </button>
                              <button
                                type="reset"
                                className="btn btn-sm-new btn-danger btn-danger-new"
                                onClick={onReset}
                              >
                                Reset
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
