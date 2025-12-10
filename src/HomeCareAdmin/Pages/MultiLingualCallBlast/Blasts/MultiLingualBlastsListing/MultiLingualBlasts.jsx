import React from "react";
import { Link } from "react-router-dom";

export default function MultiLingualBlasts() {
  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          {/* <!-- search filter start --> */}
          <div className="card mb-2 mt-3">
            <div
              className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
              id="accordionFlushExample"
            >
              <div className="accordion-item ">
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
                  className="accordion-collapse visible collapse"
                  aria-labelledby="flush-heading2"
                  data-bs-parent="#accordionFlushExample"
                >
                  <div className="accordion-body">
                    <div className="row gy-1">
                      <div className="col-xl-2 col-sm-6 mb-1">
                        <label className="mb-0" htmlFor="name">
                          Name
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="name"
                          placeholder=""
                        />
                      </div>

                      <div className="col-xl-2 col-sm-6 mb-1">
                        <label className="mb-0" htmlFor="inp-ext">
                          Language
                        </label>
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option>Select Language</option>
                          <option>English</option>
                          <option>Spanish</option>
                          <option>Russian</option>
                          <option>Chinese</option>
                          <option>Creole</option>
                        </select>
                      </div>

                      <div className="col-xl-2 col-sm-6 mb-1">
                        <label className="form-label mb-0">Date</label>
                        <input
                          className="form-control form-control-sm w-100 w-100"
                          type="date"
                          value="01/01/2024"
                        />
                      </div>
                      <div className="col-xl-2 col-sm-6 mb-1">
                        <label className="mb-0" htmlFor="inp-ext">
                          Status
                        </label>
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option>Select Status</option>
                          <option>Send</option>
                          <option>Failed</option>
                        </select>
                      </div>
                      <div className="col-xl-auto col-sm-6">
                        <div className="pt-xl-mn-15 mt-2">
                          <button
                            type="submit"
                            className="btn btn-sm fs-13 btn-primary btn-primary-new me-1"
                          >
                            Filter
                          </button>
                          <button
                            type="submit"
                            className="btn btn-sm fs-13 btn-danger btn-danger-new"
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

          {/* <!-- Add Blast btn --> */}
          <div className="row gy-0 mb-2 mt-2">
            <div className="col-xxl-12 col-md-12">
              <div className="text-end">
                <Link
                  className={`btn btn-success btn-success-new text-white ft-13 btn-padding`}
                  to="/admin/multi-lingual-call-blast/blasts/add"
                >
                  <i className="ri-add-line"></i> Add Blast
                </Link>
              </div>
            </div>
          </div>
          {/* <!-- search filter end --> */}
          <div className="row">
            <div className="col-xl-12">
              <div className="card mb-2 h-inherit">
                <div className="card-body mt-1 p-2">
                  <div className="table-responsive">
                    <table className="table table-tickets table-bordered table-responsive-sm table-sm mb-0 main-table">
                      <thead className="">
                        <tr className="bg-green">
                          <th rowSpan="2">Name</th>
                          <th rowSpan="2">Message </th>
                          <th rowSpan="2">Language </th>
                          <th rowSpan="2">Date</th>
                          <th colSpan="2" className="text-center">
                            Status{" "}
                          </th>
                          <th
                            rowSpan="2"
                            className="w-120 text-center width-action-block"
                          >
                            Action
                          </th>
                        </tr>
                        <tr className="bg-green">
                          <th className="text-center">Sent</th>
                          <th className="text-center">Failed</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Timesheet Needed</td>
                          <td>
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nemo..{" "}
                          </td>
                          <td>English</td>
                          <td>12/12/2024</td>
                          <td className="text-end pe-2">50</td>
                          <td className="text-end pe-2">100</td>
                          <td className="sm-btn text-end">
                            <Link
                              className={`btn btn-warning  btn-warning-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/view"
                              data-bs-placement="top"
                              data-tooltip="View"
                            >
                              <i className="ri-eye-line"></i>
                            </Link>

                            <Link
                              className={`btn btn-primary btn-primary-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/edit"
                              data-bs-placement="top"
                              data-tooltip="Edit"
                            >
                              <i className="ri-pencil-line"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-danger-new btn-sm"
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>Visit Change </td>
                          <td>
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nemo..{" "}
                          </td>
                          <td>France</td>
                          <td>22/11/2024</td>
                          <td className="text-end pe-2">60</td>
                          <td className="text-end pe-2">80</td>
                          <td className="sm-btn text-end">
                            <Link
                              className={`btn btn-warning  btn-warning-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/view"
                              data-bs-placement="top"
                              data-tooltip="View"
                            >
                              <i className="ri-eye-line"></i>
                            </Link>

                            <Link
                              className={`btn btn-primary btn-primary-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/edit"
                              data-bs-placement="top"
                              data-tooltip="Edit"
                            >
                              <i className="ri-pencil-line"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-danger-new btn-sm"
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>Compliance Needed</td>
                          <td>
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nemo..{" "}
                          </td>
                          <td>English</td>
                          <td>12/12/2024</td>
                          <td className="text-end pe-2">40</td>
                          <td className="text-end pe-2">80</td>
                          <td className="sm-btn text-end">
                            <Link
                              className={`btn btn-warning  btn-warning-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/view"
                              data-bs-placement="top"
                              data-tooltip="View"
                            >
                              <i className="ri-eye-line"></i>
                            </Link>

                            <Link
                              className={`btn btn-primary btn-primary-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/edit"
                              data-bs-placement="top"
                              data-tooltip="Edit"
                            >
                              <i className="ri-pencil-line"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-danger-new btn-sm"
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>Timesheet Needed </td>
                          <td>
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nemo..{" "}
                          </td>
                          <td>France</td>
                          <td>22/11/2024</td>
                          <td className="text-end pe-2">65</td>
                          <td className="text-end pe-2">54</td>
                          <td className="sm-btn text-end">
                            <Link
                              className={`btn btn-warning  btn-warning-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/view"
                              data-bs-placement="top"
                              data-tooltip="View"
                            >
                              <i className="ri-eye-line"></i>
                            </Link>

                            <Link
                              className={`btn btn-primary btn-primary-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/edit"
                              data-bs-placement="top"
                              data-tooltip="Edit"
                            >
                              <i className="ri-pencil-line"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-danger-new btn-sm"
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>Visit Change</td>
                          <td>
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nemo..{" "}
                          </td>
                          <td>English</td>
                          <td>12/12/2024</td>
                          <td className="text-end pe-2">35</td>
                          <td className="text-end pe-2">80</td>
                          <td className="sm-btn text-end">
                            <Link
                              className={`btn btn-warning  btn-warning-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/view"
                              data-bs-placement="top"
                              data-tooltip="View"
                            >
                              <i className="ri-eye-line"></i>
                            </Link>

                            <Link
                              className={`btn btn-primary btn-primary-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/edit"
                              data-bs-placement="top"
                              data-tooltip="Edit"
                            >
                              <i className="ri-pencil-line"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-danger-new btn-sm"
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>Compliance Needed </td>
                          <td>
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nemo..{" "}
                          </td>
                          <td>France</td>
                          <td>22/11/2024</td>
                          <td className="text-end pe-2">80</td>
                          <td className="text-end pe-2">60</td>
                          <td className="sm-btn text-end">
                            <Link
                              className={`btn btn-warning  btn-warning-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/view"
                              data-bs-placement="top"
                              data-tooltip="View"
                            >
                              <i className="ri-eye-line"></i>
                            </Link>

                            <Link
                              className={`btn btn-primary btn-primary-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/edit"
                              data-bs-placement="top"
                              data-tooltip="Edit"
                            >
                              <i className="ri-pencil-line"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-danger-new btn-sm"
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>Timesheet Needed</td>
                          <td>
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nemo..{" "}
                          </td>
                          <td>English</td>
                          <td>12/12/2024</td>
                          <td className="text-end pe-2">52</td>
                          <td className="text-end pe-2">70</td>
                          <td className="sm-btn text-end">
                            <Link
                              className={`btn btn-warning  btn-warning-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/view"
                              data-bs-placement="top"
                              data-tooltip="View"
                            >
                              <i className="ri-eye-line"></i>
                            </Link>

                            <Link
                              className={`btn btn-primary btn-primary-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/edit"
                              data-bs-placement="top"
                              data-tooltip="Edit"
                            >
                              <i className="ri-pencil-line"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-danger-new btn-sm"
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>Visit Change </td>
                          <td>
                            Lorem, ipsum dolor sit amet consectetur adipisicing
                            elit. Nemo..{" "}
                          </td>
                          <td>France</td>
                          <td>22/11/2024</td>
                          <td className="text-end pe-2">65</td>
                          <td className="text-end pe-2">55</td>
                          <td className="sm-btn text-end">
                            <Link
                              className={`btn btn-warning  btn-warning-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/view"
                              data-bs-placement="top"
                              data-tooltip="View"
                            >
                              <i className="ri-eye-line"></i>
                            </Link>

                            <Link
                              className={`btn btn-primary btn-primary-new btn-sm me-1`}
                              to="/admin/multi-lingual-call-blast/blasts/edit"
                              data-bs-placement="top"
                              data-tooltip="Edit"
                            >
                              <i className="ri-pencil-line"></i>
                            </Link>
                            <button
                              type="button"
                              className="btn btn-danger btn-danger-new btn-sm"
                              data-tooltip="Delete"
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <Pagination /> */}
          <br />
          {/* <!-- container-fluid --> */}
        </div>
      </div>
      {/* <!-- End Page-content --> */}
    </div>
  );
}
