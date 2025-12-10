import React from "react";

import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function ComplianceOverview() {
  return (
    <>
      <UseTitle formattedTitle="Compliance Overview | Compliance Management" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-3">
              <div className="row">
                <div className="col-12">
                  <div className="card mb-3">
                    <div className="card-body p-0  filter-block-list">
                      <div
                        className="accordion accordion-flush border p-0"
                        id="accordionFlushExample"
                      >
                        <div className="accordion-item">
                          <h2 className="accordion-header">
                            <button
                              className="accordion-button pading-filter-heading collapsed p-2"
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
                            <div className="accordion-body digital-card-row">
                              <div className="row gy-1">
                                <div className="col-xl-2 col-sm-6">
                                  <label className="mb-0" htmlFor="category">
                                    Caregiver Name
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control form-control-sm w-100 w-100"
                                    id="exampleFormControlInput1"
                                    placeholder=""
                                  />
                                </div>
                                <div className="col-xl-2 col-sm-6">
                                  <label className="mb-0" htmlFor="category">
                                    Caregiver Phone
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control form-control-sm w-100 w-100"
                                    id="exampleFormControlInput1"
                                    placeholder=""
                                  />
                                </div>
                                <div className="col-xl-2 col-sm-6">
                                  <label className="mb-0" htmlFor="category">
                                    Compliance Item
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control form-control-sm w-100 w-100"
                                    id="exampleFormControlInput1"
                                    placeholder=""
                                  />
                                </div>
                                <div className="col-xl-2 col-sm-6">
                                  <label className="mb-0" htmlFor="category">
                                    Due Date Range
                                  </label>
                                  <input
                                    type="text"
                                    className=" form-control form-control-sm w-100 w-100 input-date-filter"
                                    name="daterange"
                                    value=""
                                  />
                                </div>
                                <div className="col-xl-2  col-sm-6  form-select-new">
                                  <label className="mb-0" htmlFor="category">
                                    Sent
                                  </label>
                                  <select
                                    className="form-select form-select-sm"
                                    aria-label="Default select example"
                                  >
                                    <option selected="">Select </option>
                                    <option value="1">Yes</option>
                                    <option value="2">No</option>
                                  </select>
                                </div>
                                <div className="col-xl-2  col-sm-6  form-select-new">
                                  <label className="mb-0" htmlFor="category">
                                    Received
                                  </label>
                                  <select
                                    className="form-select form-select-sm"
                                    aria-label="Default select example"
                                  >
                                    <option selected="">Select </option>
                                    <option value="1">Yes</option>
                                    <option value="2">No</option>
                                  </select>
                                </div>
                                <div className="col-xl-2  col-sm-6  form-select-new">
                                  <label className="mb-0" htmlFor="category">
                                    Updated
                                  </label>
                                  <select
                                    className="form-select form-select-sm"
                                    aria-label="Default select example"
                                  >
                                    <option selected="">Select </option>
                                    <option value="1">Yes</option>
                                    <option value="2">No</option>
                                  </select>
                                </div>
                                <div className="col-xl-auto col-sm-6 pt-1">
                                  <div className="pt-18">
                                    <button
                                      type="submit"
                                      className="btn btn-sm btn-padding btn-primary btn-primary-new fs-13"
                                    >
                                      Filter
                                    </button>
                                    &nbsp;&nbsp;
                                    <button
                                      type="submit"
                                      className="btn btn-sm btn-padding btn-danger btn-danger-new text-white fs-13"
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
              <div className="row align-items-center">
                <div className="col-xl-12">
                  <div className="card mb-2 h-inherit">
                    <div className="card-body p-2">
                      <div className="row checkbox-size d-flex align-items-center">
                        <div className="col-lg-auto">
                          <div className="d-flex align-items-center">
                            <h5 className="mb-0 text-dark text-base font-medium">
                              Total Search Results : 100
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-auto">
                          <div className="d-flex align-items-center">
                            <input
                              className="form-check-input me-2 mt-0"
                              type="checkbox"
                              id="formCheck1"
                            />
                            <h5 className="mb-0 text-dark text-base font-medium">
                              {" "}
                              Sent
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-auto">
                          <div className="d-flex align-items-center">
                            <input
                              className="form-check-input me-2 mt-0"
                              type="checkbox"
                              id="formCheck1"
                            />
                            <h5 className="mb-0 text-dark text-base font-medium">
                              {" "}
                              Received
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-auto">
                          <div className="d-flex align-items-center">
                            <input
                              className="form-check-input me-2 mt-0"
                              type="checkbox"
                              id="formCheck1"
                            />
                            <h5 className="mb-0 text-dark text-base font-medium">
                              Updated
                            </h5>
                          </div>
                        </div>
                        <div className="col-auto ms-auto">
                          <div className="d-flex align-items-center">
                            <button
                              type="submit"
                              className="me-2 btn btn-primary btn-primary-new ft-14 btn-padding"
                              data-bs-toggle="modal"
                              data-bs-target="#AddTemplates"
                            >
                              <i className="ri-file-add-line me-2 align-middle label-icon align-middle"></i>
                              Add
                            </button>
                            <button
                              type="submit"
                              className="btn btn-info btn-info-new ft-14 btn-padding"
                            >
                              <i className="ri-send-plane-fill me-2 align-middle label-icon align-middle"></i>
                              Send
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-xl-12">
                  <div className="card mb-2 h-inherit">
                    <div className="card-body mt-1 p-2">
                      <div className="table-responsive">
                        <table className="table table-striped table-bordered table-responsive-sm table-sm">
                          <thead className="table-light">
                            <tr className="bg-green">
                              <th>#</th>
                              <th>Caregiver Code</th>
                              <th>Caregiver Name</th>
                              <th>Caregiver Phone</th>
                              <th>Compliance Item</th>
                              <th>Due Date</th>
                              <th>Sent</th>
                              <th>Received</th>
                              <th>Updated</th>
                              <th className="text-center w-155">Commands</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th>
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  name=""
                                  id=""
                                />
                              </th>
                              <td>4321</td>
                              <td>Jane Smith</td>
                              <td>212-555-1234</td>
                              <td>Annual Health Assessment</td>
                              <td>11/22/2024</td>
                              <td>
                                09/26/2024 <br /> 05:00AM
                              </td>
                              <td>
                                10/30/2024 <br /> 09:00PM
                              </td>
                              <td>
                                07/11/2024 <br /> 04:00AM
                              </td>
                              <td className="text-end">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1"
                                  data-tooltip="Send"
                                >
                                  <i className="ri-send-plane-fill label-icon align-middle text-white"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-success btn-success-new btn-sm me-1"
                                  data-tooltip="View"
                                >
                                  <i className="ri-eye-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn7 btn-sm me-1"
                                  data-tooltip="Print"
                                >
                                  {" "}
                                  <i className="ri-u-disk-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new  btn-sm"
                                  data-tooltip="Push to HHA"
                                >
                                  {" "}
                                  <i className="ri-stackshare-fill label-icon text-white align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <th>
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  name=""
                                  id=""
                                />
                              </th>
                              <td>5234</td>
                              <td>Michael Brown</td>
                              <td>646-222-5678</td>
                              <td>Initial competency</td>
                              <td>11/23/2024</td>
                              <td>
                                09/26/2024 <br /> 05:00AM
                              </td>
                              <td>
                                10/30/2024 <br /> 09:00PM
                              </td>
                              <td>
                                07/11/2024 <br /> 04:00AM
                              </td>
                              <td className="text-end">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1"
                                  data-tooltip="Send"
                                >
                                  <i className="ri-send-plane-fill label-icon align-middle text-white"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-success btn-success-new btn-sm me-1"
                                  data-tooltip="View"
                                >
                                  <i className="ri-eye-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn7 btn-sm me-1"
                                  data-tooltip="Print"
                                >
                                  {" "}
                                  <i className="ri-u-disk-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new  btn-sm"
                                  data-tooltip="Push to HHA"
                                >
                                  {" "}
                                  <i className="ri-stackshare-fill label-icon text-white align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <th>
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  name=""
                                  id=""
                                />
                              </th>
                              <td>1234</td>
                              <td>Emily Johnson</td>
                              <td>718-333-4567</td>
                              <td>Pre-employment Physical</td>
                              <td>11/25/2024</td>
                              <td>
                                11/20/2024 <br /> 11:00AM
                              </td>
                              <td>
                                12/15/2024 <br /> 12:00PM
                              </td>
                              <td>
                                12/19/2024 <br /> 01:00AM
                              </td>
                              <td className="text-end">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1"
                                  data-tooltip="Send"
                                >
                                  <i className="ri-send-plane-fill label-icon align-middle text-white"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-success btn-success-new btn-sm me-1"
                                  data-tooltip="View"
                                >
                                  <i className="ri-eye-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn7 btn-sm me-1"
                                  data-tooltip="Print"
                                >
                                  {" "}
                                  <i className="ri-u-disk-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new  btn-sm"
                                  data-tooltip="Push to HHA"
                                >
                                  {" "}
                                  <i className="ri-stackshare-fill label-icon text-white align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <th>
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  name=""
                                  id=""
                                />
                              </th>
                              <td>8534</td>
                              <td>Chris Lee</td>
                              <td>347-555-7890</td>
                              <td>Professional License Verification</td>
                              <td>11/26/2024</td>
                              <td>
                                09/26/2024 <br /> 05:00AM
                              </td>
                              <td>
                                10/30/2024 <br /> 09:00PM
                              </td>
                              <td>
                                07/11/2024 <br /> 04:00AM
                              </td>
                              <td className="text-end">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1"
                                  data-tooltip="Send"
                                >
                                  <i className="ri-send-plane-fill label-icon align-middle text-white"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-success btn-success-new btn-sm me-1"
                                  data-tooltip="View"
                                >
                                  <i className="ri-eye-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn7 btn-sm me-1"
                                  data-tooltip="Print"
                                >
                                  {" "}
                                  <i className="ri-u-disk-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new  btn-sm"
                                  data-tooltip="Push to HHA"
                                >
                                  {" "}
                                  <i className="ri-stackshare-fill label-icon text-white align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <th>
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  name=""
                                  id=""
                                />
                              </th>
                              <td>9634</td>
                              <td>Sarah White</td>
                              <td>516-444-1234</td>
                              <td>Quantiferon</td>
                              <td>11/27/2024</td>
                              <td>
                                11/20/2024 <br /> 11:00AM
                              </td>
                              <td>
                                12/15/2024 <br /> 12:00PM
                              </td>
                              <td>
                                12/19/2024 <br /> 01:00AM
                              </td>
                              <td className="text-end">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1"
                                  data-tooltip="Send"
                                >
                                  <i className="ri-send-plane-fill label-icon align-middle text-white"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-success btn-success-new btn-sm me-1"
                                  data-tooltip="View"
                                >
                                  <i className="ri-eye-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn7 btn-sm me-1"
                                  data-tooltip="Print"
                                >
                                  {" "}
                                  <i className="ri-u-disk-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new  btn-sm"
                                  data-tooltip="Push to HHA"
                                >
                                  {" "}
                                  <i className="ri-stackshare-fill label-icon text-white align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <th>
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  name=""
                                  id=""
                                />
                              </th>
                              <td>7534</td>
                              <td>David Wilson</td>
                              <td>929-333-5678</td>
                              <td>Rubella MMR</td>
                              <td>11/28/2024</td>
                              <td>
                                09/26/2024 <br /> 05:00AM
                              </td>
                              <td>
                                10/30/2024 <br /> 09:00PM
                              </td>
                              <td>
                                07/11/2024 <br /> 04:00AM
                              </td>
                              <td className="text-end">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1"
                                  data-tooltip="Send"
                                >
                                  <i className="ri-send-plane-fill label-icon align-middle text-white"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-success btn-success-new btn-sm me-1"
                                  data-tooltip="View"
                                >
                                  <i className="ri-eye-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn7 btn-sm me-1"
                                  data-tooltip="Print"
                                >
                                  {" "}
                                  <i className="ri-u-disk-line label-icon text-white align-middle"></i>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new  btn-sm"
                                  data-tooltip="Push to HHA"
                                >
                                  {" "}
                                  <i className="ri-stackshare-fill label-icon text-white align-middle"></i>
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

              {/* <!-- container-fluid --> */}
            </div>
          </div>
          {/* <!-- End Page-content --> */}
        </div>
        {/* <!-- end main content--> */}
      </div>

      {/* <!-- add template modal start--> */}
      <div
        className="modal fade zoomIn chatbox-modal"
        id="AddTemplates"
        tabIndex="-1"
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title text-base font-medium" id="#">
                Add
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body p-3">
              <div className="row">
                <div className="col-12  mb-3">
                  <label className="form-label mb-0 text-dark ft-14 ">
                    Item
                  </label>
                  <div className="form-select-new">
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                    >
                      <option selected>Select Item</option>
                      <option value="1">Annual Competency</option>
                      <option value="2">Initial competency</option>
                      <option value="2">Pre-employment Physical</option>
                    </select>
                  </div>
                </div>
                <div className="col-6 mb-3">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Caregiver Name{" "}
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm w-100 w-100"
                    id="exampleFormControlInput1"
                    placeholder="Search Caregiver Name"
                  />
                </div>
                <div className="col-6  mb-3">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Caregiver Code
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm w-100 w-100"
                    id="exampleFormControlInput1"
                    placeholder="Search Caregiver Code"
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer m-0 bg-light py-2">
              <button
                type="button"
                className="btn btn-danger btn-danger-new btn-padding"
                data-bs-dismiss="modal"
              >
                <i className="ri-close-line align-bottom"></i>
                Close
              </button>
              <button
                type="submit"
                className="btn btn-success btn-success-new btn-padding"
                id="addNewFolder"
              >
                <i className="ri-file-add-line align-bottom"></i> Add
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
