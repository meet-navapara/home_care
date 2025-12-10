import React from "react";

export default function Messages() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 w-full  mx-auto">
      <div className="flex justify-between pb-2 items-center">
        <h4 className="text-lg font-semibold text-theme-red mb-2 flex items-center">
          Messages
        </h4>
        <button className="bg-success text-white px-3 py-1 rounded">
          <i className="ri-download-2-line mr-1"></i> Export
        </button>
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
                  {/* <div className="col mb-1">
                    <label className="mb-0" htmlFor="code">
                      Inservice Item
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm w-100 w-100"
                      id="exampleFormControlInput1"
                      placeholder=""
                    />
                  </div> */}
                  <div className="col mb-1">
                    <label className="mb-0" htmlFor="code">
                      Phone Number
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
                      Date & Time
                    </label>
                    <input
                      type="dateTime"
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
            <th> Caregiver Name</th>
            <th> Code</th>
            {/* <th> Inservice Item</th> */}
            <th> Phone Number</th>
            <th> Messages</th>
            <th> Status</th>
            <th> Date & Time</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td >Kevin Smith</td>
            <td >78936</td>
            {/* <td >Annual Health Assessment</td> */}
            <td >123-456-7890</td>
            <td >
             Kevin Smith, Your yearly health checkup ensures early detection and peace of
              mind.
            </td>
            <td >
            <div className=" text-green-500 flex items-center">
              
              <i className="ri-checkbox-circle-line mr-1"></i> Sent
            </div>
            </td>
            <td >10/15/2024 10:30 AM</td>
          </tr>
          <tr>
            <td >James Anderson</td>
            <td >52636</td>
            {/* <td >CPR Certification</td> */}
            <td >526-639-7890</td>
            <td >
             James Anderson, Upcoming CPR Certification due—complete your training soon.
            </td>
            <td >
            <div className=" text-green-500 flex items-center">
              
              <i className="ri-checkbox-circle-line mr-1"></i> Sent
            </div>
            </td>
            <td >10/15/2024 10:30 AM</td>
          </tr>
          <tr>
            <td >Kevin Smith</td>
            <td >78936</td>
            {/* <td >CPR Certification</td> */}
            <td >789-456-7890</td>
            <td >
             Kevin Smith, Upcoming CPR Certification due—complete your training soon.
            </td>
            <td >
            <div className=" text-green-500 flex items-center">
              
              <i className="ri-checkbox-circle-line mr-1"></i> Sent
            </div>
            </td>
            <td >10/15/2024 10:30 AM</td>
          </tr>
          <tr>
            <td >James Anderson</td>
            <td >52636</td>
            {/* <td >Annual Health Assessment</td> */}
            <td >632-789-7890</td>
            <td >
              James Anderson, Your yearly health checkup ensures early detection and peace of
              mind.
            </td>
            <td >
            <div className=" text-green-500 flex items-center">
              
              <i className="ri-checkbox-circle-line mr-1"></i> Sent
            </div>
            </td>
            <td >10/15/2024 10:30 AM</td>
          </tr>
          <tr>
            <td >Kevin Smith</td>
            <td >78936</td>
            {/* <td >Annual Health Assessment</td> */}
            <td >123-456-7890</td>
            <td >
              Kevin Smith, Your yearly health checkup ensures early detection and peace of
              mind.
            </td>
            <td >
            <div className=" text-green-500 flex items-center">
              
              <i className="ri-checkbox-circle-line mr-1"></i> Sent
            </div>
            </td>
            <td >10/15/2024 10:30 AM</td>
          </tr>
          <tr>
            <td >James Anderson</td>
            <td >52636</td>
            {/* <td >CPR Certification</td> */}
            <td >987-653-7890</td>
            <td >
              James Anderson, Upcoming CPR Certification due—complete your training soon.
            </td>
            <td >
            <div className=" text-green-500 flex items-center">
              
              <i className="ri-checkbox-circle-line mr-1"></i> Sent
            </div>
            </td>
            <td >10/15/2024 10:30 AM</td>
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
  );
}
