import React from "react";

export default function CallLogs() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 w-full mx-auto">
      <div className="flex justify-between pb-2 items-center">
        <h4 className="text-lg font-semibold text-theme-red mb-2 flex items-center">
          Call Logs
        </h4>
        <button className="bg-success text-white px-3 py-1 rounded">
          <i className="ri-download-2-line mr-1"></i> Export
        </button>
      </div>
      {/* Filters */}
      <div className="mb-2">
        <div
          className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
          id="accordionFlushExample"
        >
          <div className="accordion-item">
            <div className="accordion-header" id="flush-heading1">
              <button
                className="accordion-button collapsed pading-filter-heading border p-2"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapse1"
                aria-expanded="false"
                aria-controls="flush-collapse1"
              >
                <h5 className="mb-0">Filter</h5>
              </button>
            </div>
            <div
              id="flush-collapse1"
              className="accordion-collapse border-end border-bottom border-start visible collapse"
              aria-labelledby="flush-heading2"
              data-bs-parent="#accordionFlushExample"
            >
              <div className="accordion-body digital-card-row">
                <div className="row align-items-end gy-1">
                  <div className="col mb-1">
                    <label className="mb-0" htmlFor="caregiverName">
                      Caregiver Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm w-100"
                      id="caregiverName"
                      placeholder=""
                    />
                  </div>
                  <div className="col mb-1">
                    <label className="mb-0" htmlFor="caregiverCode">
                      Caregiver Code
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm w-100"
                      id="caregiverCode"
                      placeholder=""
                    />
                  </div>
                  <div className="col mb-1">
                    <label className="mb-0" htmlFor="Status">
                      Status
                    </label>
                    <select className="form-select form-select-sm" id="Status">
                      <option value="">Select</option>
                      <option value="completed">Completed</option>
                      <option value="missed">Missed</option>
                      <option value="in-progress">In Progress</option>
                    </select>
                  </div>
                  <div className="col-xl-auto flex items-center mb-1 col-sm-6">
                    <div>
                      <button
                        type="submit"
                        className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                      >
                        Filter
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger btn-danger-new fs-13"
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
      {/* Table */}
      <table className="table table-striped table-bordered table-responsive-sm table-sm mt-3">
        <thead className="table-light">
          <tr className="bg-gray-100">
            <th>Caregiver Name</th>
            <th>Code</th>
            <th>Scheduled Start/End Time</th>

            <th>Visit Start/End Time</th>

            <th>Response</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Kevin Smith</td>
            <td>78936</td>
            <td>
              09:00 AM <br />
              11:00 AM
            </td>

            <td>
              09:05 AM <br />
              11:02 AM
            </td>
            <td>On Time</td>
            <td className="p-2 border text-green-500">Completed</td>
            <td>
              <button
                data-tooltip="View Details"
                className="btn-sm btn-primary text-[#fff] btn"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasExample"
                aria-controls="offcanvasExample"
              >
                <i className="ri-eye-line"></i>
              </button>
            </td>
          </tr>
          <tr>
            <td>James Anderson</td>
            <td>92345</td>
            <td>
              10:00 AM <br />
              12:00 PM
            </td>

            <td>—</td>

            <td>Missed Visit</td>
            <td className="p-2 border text-red-500">Missed</td>
            <td>
              <button
                data-tooltip="View Details"
                className="btn-sm btn-primary text-[#fff] btn"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasExample"
                aria-controls="offcanvasExample"
              >
                <i className="ri-eye-line"></i>
              </button>
            </td>
          </tr>
          <tr>
            <td>Emily Johnson</td>
            <td>69645</td>
            <td>
              08:00 AM <br />
              10:00 AM
            </td>

            <td>
              08:20 AM <br />
              09:45 AM
            </td>

            <td>Forgot to Clock In</td>
            <td className="p-2 border text-yellow-600">In Progress</td>
            <td>
              <button
                data-tooltip="View Details"
                className="btn-sm btn-primary text-[#fff] btn"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasExample"
                aria-controls="offcanvasExample"
              >
                <i className="ri-eye-line"></i>
              </button>
            </td>
          </tr>
          {/* Add more rows as needed */}
        </tbody>
      </table>
      {/* Pagination and count */}
      <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-4">
        <div className="col-sm">
          <div className="text-muted">
            Showing <span className="fw-semibold">3</span> of{" "}
            <span className="fw-semibold">25</span> Results
          </div>
        </div>
        <div className="col-sm-auto mt-3 mt-sm-0">
          <ul className="pagination pagination-sm mb-0 ">
            <li className="page-item disabled">
              <button className="page-link me-1 rounded">←</button>
            </li>
            <li className="page-item active">
              <button className="page-link me-1 rounded">1</button>
            </li>
            <li className="page-item disabled">
              <button className="page-link">→</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
