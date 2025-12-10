import React from "react";

export default function Dashboard() {
  return (
    <>
      <div className="grid grid-cols-4 gap-4 pb-4">
        <div className="flex col-span-1 flex-col  p-3 gap-3 bg-success-new rounded shadow-lg justify-between">
          <h3 className="text-white text-lg font-medium ">Total Visits</h3>
          <div className="flex justify-between items-center">
            <h2 className="fs-22 fw-semibold ff-secondary text-white">156</h2>
            <div className="avatar-sm flex-shrink-0">
              <span className="avatar-title bg-white  rounded fs-3">
                <i className="ri-group-line text-dark"></i>
              </span>
            </div>
          </div>
        </div>
        <div className="flex col-span-1 flex-col p-3 gap-3 bg-info-new rounded shadow-lg justify-between">
          <h3 className="text-white text-lg font-medium ">Total Visits With No Clock In</h3>
          <div className="flex justify-between items-center">
            <h2 className="fs-22 fw-semibold ff-secondary text-white">425</h2>
            <div className="avatar-sm flex-shrink-0">
              <span className="avatar-title bg-white  rounded fs-3">
                <i className="ri-time-line text-dark"></i>
              </span>
            </div>
          </div>
        </div>
        <div className="flex col-span-1 flex-col  p-3 gap-3 bg-warning-new rounded shadow-lg justify-between">
          <h3 className="text-white text-lg font-medium ">Total Visits With No Clock In or Out</h3>
          <div className="flex justify-between items-center">
            <h2 className="fs-22 fw-semibold ff-secondary text-white">110</h2>
            <div className="avatar-sm flex-shrink-0">
              <span className="avatar-title bg-white  rounded fs-3">
                <i className="ri-time-line text-dark"></i>
              </span>
            </div>
          </div>
        </div>
        <div className="flex col-span-1 flex-col  p-3 gap-3 bg-primary-new rounded shadow-lg justify-between">
          <h3 className="text-white text-lg font-medium ">Total Visits with no clock out</h3>
          <div className="flex justify-between items-center">
            <h2 className="fs-22 fw-semibold ff-secondary text-white">210</h2>
            <div className="avatar-sm flex-shrink-0">
              <span className="avatar-title bg-white  rounded fs-3">
                <i className="ri-time-line text-dark"></i>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1  gap-4">
        <div className="col-span-1 bg-white rounded-lg shadow-lg p-4">
          <div className="card-header card-header-title">
            <h4 className="mb-2 text-theme-red fw-600">Recent Call Activity</h4>
          </div>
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
                        <label className="mb-0" htmlFor="category">
                          Name
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="exampleFormControlInput1"
                          placeholder=""
                        />
                      </div>
                      <div className="col mb-1">
                        <label className="mb-0" htmlFor="code">
                          Code
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="exampleFormControlInput1"
                          placeholder=""
                        />
                      </div>
                      <div className="col mb-1">
                        <label className="mb-0" htmlFor="basiInput">
                          Compl item
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="exampleFormControlInput1"
                          placeholder=""
                        />
                      </div>

                      <div className="col-xl-auto flex items-center mb-1 col-sm-6">
                        <div className="">
                          <button
                            type="submit"
                            className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                          >
                            Filter
                          </button>
                          <button
                            type="submit"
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
          <table className="table table-striped table-bordered table-responsive-sm table-sm">
            <thead className="table-light">
              <tr className="">
                <th rowSpan={2}  className="px-2 py-1 align-middle">Caregiver Name</th>
                <th rowSpan={2} className="px-2 py-1 align-middle">Code</th>
                <th colSpan={2}  className="px-2 py-1 text-center align-middle">Visit Time</th>
                <th rowSpan={2} className="px-2 py-1 align-middle">Response</th>
              </tr>
              <tr className="">
                <th className="px-2 py-1 text-center">Start</th>
                <th className="px-2 py-1 text-center">End</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                  <td>John Smith</td>
                  <td>101</td>
                  <td>09:00 AM</td>
                  <td>11:00 AM</td>
                  <td>Completed</td>
                </tr>
                <tr>
                  <td>Anita Verma</td>
                  <td>102</td>
                  <td>10:30 AM</td>
                  <td>12:00 PM</td>
                  <td>No Response</td>
                </tr>
                <tr>
                  <td>David Wilson</td>
                  <td>103</td>
                  <td>01:00 PM</td>
                  <td>03:00 PM</td>
                  <td>In Progress</td>
                </tr>
                <tr>
                  <td>Meena Gupta</td>
                  <td>104</td>
                  <td>02:15 PM</td>
                  <td>04:15 PM</td>
                  <td>Call Back Later</td>
                </tr>
                <tr>
                  <td>Ravi Kumar</td>
                  <td>105</td>
                  <td>04:30 PM</td>
                  <td>06:00 PM</td>
                  <td>Missed</td>
                </tr>
            </tbody>
          </table>
          <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-4">
            <div className="col-sm">
              <div className="text-muted">
                Showing <span className="fw-semibold">5</span> of{" "}
                <span className="fw-semibold">25</span>Results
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

        {/* <div className="col-span-1 bg-white rounded-lg shadow-lg p-4 ">
          <div className="card-header card-header-title">
            <h4 className="mb-2 text-theme-red fw-600">Upcoming Deadlines</h4>
          </div>
          <div className="mb-2">
            <div
              className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
              id="accordionFlushExample"
            >
              <div className="accordion-item">
                <div className="accordion-header" id="flush-heading2">
                  <button
                    className="accordion-button collapsed pading-filter-heading border p-2"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapse2"
                    aria-controls="flush-collapse2"
                  >
                    <h5 className="mb-0">Filter</h5>
                  </button>
                </div>
                <div
                  id="flush-collapse2"
                  className="accordion-collapse border-end border-bottom border-start visible collapse"
                  aria-labelledby="flush-heading2"
                  data-bs-parent="#accordionFlushExample"
                >
                  <div className="accordion-body digital-card-row">
                    <div className="row align-items-end gy-1">
                      <div className="col mb-1">
                        <label className="mb-0" htmlFor="category">
                          Name
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="exampleFormControlInput1"
                          placeholder=""
                        />
                      </div>
                      <div className="col mb-1">
                        <label className="mb-0" htmlFor="code">
                          Code
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="exampleFormControlInput1"
                          placeholder=""
                        />
                      </div>
                      <div className="col mb-1">
                        <label className="mb-0" htmlFor="basiInput">
                          Compl item
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="exampleFormControlInput1"
                          placeholder=""
                        />
                      </div>

                      <div className="col-xl-auto flex items-center mb-1 col-sm-6">
                        <div className="">
                          <button
                            type="submit"
                            className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                          >
                            Filter
                          </button>
                          <button
                            type="submit"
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
          <table className="table table-striped table-bordered table-responsive-sm table-sm">
            <thead className="table-light">
              <tr className="bg-gray-100">
                <th>Caregiver Name</th>
                <th>Code</th>
                <th>Compliance Item</th>
                <th>Due Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Kevin Smith</td>
                <td>78936</td>
                <td>Background Check</td>
                <td>9/15/2024</td>
                <td className="p-2 border text-red-500">Pending</td>
              </tr>
              <tr>
                <td>James Anderson</td>
                <td>92345</td>
                <td>CPR Certification</td>
                <td>10/15/2024</td>
                <td className="p-2 border text-red-500">Pending</td>
              </tr>
              <tr>
                <td>Emily Johnson</td>
                <td>69645</td>
                <td>Annual Health Assessment</td>
                <td>11/2/2024</td>
                <td className="p-2 border text-red-500">Pending</td>
              </tr>
              <tr>
                <td>Ichael Brown</td>
                <td>75845</td>
                <td>CPR Certification</td>
                <td>12/20/2024</td>
                <td className="p-2 border text-red-500">Pending</td>
              </tr>
              <tr>
                <td>Sarah Davis</td>
                <td>40245</td>
                <td>Annual Health Assessment</td>
                <td>12/24/2024</td>
                <td className="p-2 border text-red-500">Pending</td>
              </tr>
            </tbody>
          </table>
          <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-4">
            <div className="col-sm">
              <div className="text-muted">
                Showing <span className="fw-semibold">5</span> of{" "}
                <span className="fw-semibold">25</span>Results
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
        </div> */}
      </div>
    </>
  );
}
