import React from "react";
import NavTop from "../NavTop/NavTop";
import { useEffect } from "react";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function ComplianceManagementSetup() {
  return (
    <>
      <UseTitle formattedTitle="Setup | Compliance Management" />
      <div className="main-content">
        <div className="page-content">
          {/* <NavTop /> */}

          <div className="container-fluid">
            <div className="card mt-3 mb-3">
              <div
                className="card-body accordion accordion-flush p-0 filter-block-list"
                id="accordionFlushExample"
              >
                <div className="accordion-item">
                  <div className="accordion-header" id="flush-heading1">
                    <button
                      className="accordion-button collapsed pading-filter-heading border"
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
                      <div className="row gy-2">
                        <div className="col-xxl-2 col-md-6">
                          <div>
                            <label
                              htmlFor="basiInput"
                              className="form-label mb-0"
                            >
                              ID
                            </label>
                            <input
                              type="text"
                              className="form-control form-control-sm w-100 w-100"
                              id="basiInput"
                            />
                          </div>
                        </div>

                        <div className="col-xxl-4 col-md-6">
                          <div>
                            <label
                              htmlFor="basiInput"
                              className="form-label mb-0"
                            >
                              Form Name
                            </label>
                            <input
                              type="text"
                              className="form-control form-control-sm w-100 w-100"
                              id="basiInput"
                            />
                          </div>
                        </div>
                        <div className="col-xxl-2 col-md-6">
                          <div className="pt-lg-mn-15">
                            <button
                              type="submit"
                              className="btn btn-primary btn-primary-new btn-sm-new me-1"
                            >
                              Filter
                            </button>
                            <button
                              type="submit"
                              className="btn btn-sm-new btn-danger btn-danger-new"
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
            <div>
              <div className="row gy-0 mb-3">
                <div className="col-xxl-12 col-md-12">
                  <div className="text-end">
                    <button
                      className="btn btn-success btn-success-new text-white ft-13 btn-padding"
                      data-bs-toggle="modal"
                      data-bs-target="#AddTemplates"
                    >
                      <i className="ri-add-line"></i> Add Form
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="col-xl-12">
                <div className="card">
                  <div className="card-body p-2">
                    <div className="live-preview">
                      <div className="table-responsive">
                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                          <thead className="table-light">
                            <tr>
                              <th
                                width="4%"
                                className="text-start"
                                scope="col"
                              ></th>
                              <th width="6%" className="text-start" scope="col">
                                ID
                              </th>
                              <th className="text-start" scope="col">
                                Form
                              </th>
                              <th className="text-start" scope="col">
                                Caregiver Portal
                              </th>
                              <th className="text-start" scope="col">
                                Push to HHA
                              </th>
                              <th className="text-start" scope="col">
                                Compliance Type
                              </th>
                              <th className="text-center w-110">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="text-start">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="formCheck1"
                                />
                              </td>
                              <td className="text-start">1</td>
                              <td className="text-start">
                                Annual Health Assessment
                              </td>
                              <td className="text-start">
                                <span className="badge btn-success btn-success-new">
                                  Yes
                                </span>
                              </td>
                              <td className="text-start">
                                <span className="badge btn-success btn-success-new">
                                  Yes
                                </span>
                              </td>
                              <td className="text-start">Medical</td>
                              <td className="sm-btn action-buttons text-end pe-3">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1 mb-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#editForm"
                                >
                                  <span className="fs-14" data-tooltip="Edit">
                                    <i className=" ri-pencil-line label-icon align-middle"></i>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new btn-sm mb-0"
                                  data-tooltip="Delete"
                                >
                                  <i className="ri-delete-bin-fill label-icon align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td className="text-start">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="formCheck1"
                                />
                              </td>
                              <td className="text-start">2</td>
                              <td className="text-start">Annual Eval</td>
                              <td className="text-start">
                                <span className="badge btn-danger btn-danger-new">
                                  No
                                </span>
                              </td>
                              <td className="text-start">
                                <span className="badge btn-danger btn-danger-new">
                                  No
                                </span>
                              </td>
                              <td className="text-start">Medical</td>
                              <td className="sm-btn action-buttons text-end pe-3">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1 mb-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#editForm"
                                >
                                  <span className="fs-14" data-tooltip="Edit">
                                    <i className=" ri-pencil-line label-icon align-middle"></i>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new btn-sm mb-0"
                                  data-tooltip="Delete"
                                >
                                  <i className="ri-delete-bin-fill label-icon align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td className="text-start">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="formCheck1"
                                />
                              </td>
                              <td className="text-start">3</td>
                              <td className="text-start">
                                Annual Health Assessment
                              </td>
                              <td className="text-start">
                                <span className="badge btn-success btn-success-new">
                                  Yes
                                </span>
                              </td>
                              <td className="text-start">
                                <span className="badge btn-success btn-success-new">
                                  Yes
                                </span>
                              </td>
                              <td className="text-start">Other</td>
                              <td className="sm-btn action-buttons text-end pe-3">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1 mb-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#editForm"
                                >
                                  <span className="fs-14" data-tooltip="Edit">
                                    <i className=" ri-pencil-line label-icon align-middle"></i>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new btn-sm mb-0"
                                  data-tooltip="Delete"
                                >
                                  <i className="ri-delete-bin-fill label-icon align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td className="text-start">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="formCheck1"
                                />
                              </td>
                              <td className="text-start">4</td>
                              <td className="text-start">Annual Eval</td>
                              <td className="text-start">
                                <span className="badge btn-danger btn-danger-new">
                                  No
                                </span>
                              </td>
                              <td className="text-start">
                                <span className="badge btn-danger btn-danger-new">
                                  No
                                </span>
                              </td>
                              <td className="text-start">Other</td>
                              <td className="sm-btn action-buttons text-end pe-3">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1 mb-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#editForm"
                                >
                                  <span className="fs-14" data-tooltip="Edit">
                                    <i className=" ri-pencil-line label-icon align-middle"></i>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new btn-sm mb-0"
                                  data-tooltip="Delete"
                                >
                                  <i className="ri-delete-bin-fill label-icon align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td className="text-start">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="formCheck1"
                                />
                              </td>
                              <td className="text-start">5</td>
                              <td className="text-start">
                                Annual Health Assessment
                              </td>
                              <td className="text-start">
                                <span className="badge btn-success btn-success-new">
                                  Yes
                                </span>
                              </td>
                              <td className="text-start">
                                <span className="badge btn-success btn-success-new">
                                  Yes
                                </span>
                              </td>
                              <td className="text-start">Medical</td>
                              <td className="sm-btn action-buttons text-end pe-3">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1 mb-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#editForm"
                                >
                                  <span className="fs-14" data-tooltip="Edit">
                                    <i className=" ri-pencil-line label-icon align-middle"></i>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new btn-sm mb-0"
                                  data-tooltip="Delete"
                                >
                                  <i className="ri-delete-bin-fill label-icon align-middle"></i>
                                </button>
                              </td>
                            </tr>
                            <tr>
                              <td className="text-start">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="formCheck1"
                                />
                              </td>
                              <td className="text-start">6</td>
                              <td className="text-start">Annual Eval</td>
                              <td className="text-start">
                                <span className="badge btn-success btn-success-new">
                                  Yes
                                </span>
                              </td>
                              <td className="text-start">
                                <span className="badge btn-success btn-success-new">
                                  Yes
                                </span>
                              </td>
                              <td className="text-start">Medical</td>
                              <td className="sm-btn action-buttons text-end pe-3">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new btn-sm me-1 mb-0"
                                  data-bs-toggle="modal"
                                  data-bs-target="#editForm"
                                >
                                  <span className="fs-14" data-tooltip="Edit">
                                    <i className=" ri-pencil-line label-icon align-middle"></i>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-danger btn-danger-new btn-sm mb-0"
                                  data-tooltip="Delete"
                                >
                                  <i className="ri-delete-bin-fill label-icon align-middle"></i>
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="align-items-center mt-2 row text-center text-sm-start"></div>
                    </div>
                  </div>
                  {/* <!-- end card-body --> */}
                </div>
                {/* <!-- end card --> */}
              </div>
              {/* <!-- end chat-wrapper --> */}
            </div>
            {/* <Pagination /> */}
            {/* <!-- end col --> */}
          </div>
          {/* <!-- End Page-content --> */}
        </div>
        {/* <!-- end main content--> */}
      </div>
      {/* <!-- end main content--> */}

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
              <h5 className="modal-title" id="#">
                Add Form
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
                <div className="col-4 mb-1">
                  <label className="form-label mb-0 text-dark ft-14 ">
                    Compliance Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm w-100 w-100"
                    placeholder="Annual EVV Attestation"
                  />
                </div>
                <div className="col-4 mb-1">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Display in Caregiver Portal
                  </label>
                  <div
                    className="btn-group btn-group-sm"
                    role="group"
                    aria-label="Basic radio toggle button group"
                  >
                    <input
                      type="radio"
                      className="btn-check"
                      name="portal"
                      id="btnradio1"
                      autoComplete="on"
                      checked
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="btnradio1"
                    >
                      Yes
                    </label>
                    <input
                      type="radio"
                      className="btn-check"
                      name="portal"
                      id="btnradio2"
                      autoComplete="off"
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="btnradio2"
                    >
                      No
                    </label>
                  </div>
                </div>

                <div className="col-4  mb-1">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Push to HHA Exchange
                  </label>
                  <div
                    className="btn-group btn-group-sm"
                    role="group"
                    aria-label="Basic radio toggle button group"
                  >
                    <input
                      type="radio"
                      className="btn-check"
                      name="pushtohha"
                      id="btnradio3"
                      autoComplete="off"
                      checked
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="btnradio3"
                    >
                      Yes
                    </label>
                    <input
                      type="radio"
                      className="btn-check"
                      name="pushtohha"
                      id="btnradio4"
                      autoComplete="on"
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="btnradio4"
                    >
                      No
                    </label>
                  </div>
                </div>
                <div className="col-4  mb-1">
                  <label className="form-label mb-0 text-dark ft-14 ">
                    Form to be Used
                  </label>
                  <div className="form-select-new">
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                    >
                      <option selected>Select Form</option>
                      <option value="1">EVV</option>
                      <option value="2">Annual Health Assessment</option>
                      <option value="2">Flu</option>
                    </select>
                  </div>
                </div>
                <div className="col-4  mb-1">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Compliance Type
                  </label>
                  <select
                    className="form-select form-select-sm"
                    id="complianceType"
                    aria-label="Default select example"
                  >
                    <option>Select Compliance Type</option>
                    <option value="1" selected>
                      Medical{" "}
                    </option>
                    <option value="2">Other</option>
                    <option value="3">N/A</option>
                  </select>
                </div>
                <div className="col-4  mb-1">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Manual Approval <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="form-select form-select-sm"
                    required
                    aria-label="Default select example"
                  >
                    <option>Select Manual Automatic</option>
                    <option value="1" selected>
                      Yes{" "}
                    </option>
                    <option value="2">No</option>
                  </select>
                </div>
                <div className="col-12">
                  <div className="compliance-content-block bg-light px-2 py-2 mt-2 hidden border">
                    <div className="row">
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Compliance Item to be Updated
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Medical ID</option>
                            <option value="1">ASF52A859</option>
                            <option value="2">POQ52A859</option>
                            <option value="3">YUI52A885</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Performed/Completed Date
                        </label>
                        <input
                          className="input-date-new form-control"
                          type="text"
                          name="daterange"
                          value=""
                        />
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Result
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Result</option>
                            <option value="1">Result One</option>
                            <option value="2">Result Two</option>
                            <option value="2">Result Three</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Comments
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Comments</option>
                            <option value="1">Comments One</option>
                            <option value="2">Comments Two</option>
                            <option value="2">Comments Three</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="other-content-block bg-light px-2 hidden py-2 mt-2 border">
                    <div className="row">
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Date Preformed
                        </label>
                        <input
                          className="input-date-new form-control"
                          type="text"
                          name="daterange"
                          value=""
                        />
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Result
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Result</option>
                            <option value="1">Result One</option>
                            <option value="2">Result Two</option>
                            <option value="2">Result Three</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Score
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Score</option>
                            <option value="1">Score One</option>
                            <option value="2">Score Two</option>
                            <option value="2">Score Three</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Notes
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Notes</option>
                            <option value="1">Notes One</option>
                            <option value="2">Notes Two</option>
                            <option value="2">Notes Three</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="ft-w600 bg-white heading-api-title text-dark ft-18 mt-2 mb-0">
                  Notification Settings
                </h3>
                <div className="col-12">
                  <div className="other-content-block bg-light px-2 py-2 border">
                    <div className="row">
                      <div className="col-4  mb-1">
                        <label className="form-label mb-0 text-dark ft-14 d-block">
                          Alert caregiver when coming due
                        </label>
                        <div
                          className="btn-group btn-group-sm"
                          role="group"
                          aria-label="Basic radio toggle button group"
                        >
                          <input
                            type="radio"
                            className="btn-check"
                            name="alertCaregiver"
                            id="btnradio5"
                            autoComplete="off"
                            checked
                          />
                          <label
                            className="btn btn-outline-primary"
                            htmlFor="btnradio5"
                          >
                            Yes
                          </label>
                          <input
                            type="radio"
                            className="btn-check"
                            name="alertCaregiver"
                            id="btnradio6"
                            autoComplete="on"
                          />
                          <label
                            className="btn btn-outline-primary"
                            htmlFor="btnradio6"
                          >
                            No
                          </label>
                        </div>
                      </div>
                      <div className="col-4  mb-1">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          How many days before?
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Days</option>
                            <option value="1">7</option>
                            <option value="2">30</option>
                            <option value="2">90</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-4  mb-1">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Frequency if not Completed
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Frequency</option>
                            <option value="1">Weekly</option>
                            <option value="2">Bi-Weekly</option>
                            <option value="2">Monthly </option>
                          </select>
                        </div>
                      </div>
                      <div className="col-12  mb-1">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Message
                        </label>
                        <textarea
                          rows="4"
                          className="form-control p-2"
                          name="comment"
                          placeholder="Message"
                        ></textarea>
                      </div>
                    </div>
                  </div>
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
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* <!-- edit template modal start--> */}
      <div
        className="modal fade zoomIn chatbox-modal"
        id="editForm"
        tabIndex="-1"
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="#">
                Edit Form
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
                <div className="col-4 mb-1">
                  <label className="form-label mb-0 text-dark ft-14 ">
                    Compliance Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-sm w-100 w-100"
                    placeholder="Annual EVV Attestation"
                  />
                </div>
                <div className="col-4 mb-1">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Display in Caregiver Portal
                  </label>
                  <div
                    className="btn-group btn-group-sm"
                    role="group"
                    aria-label="Basic radio toggle button group"
                  >
                    <input
                      type="radio"
                      className="btn-check"
                      name="editportal"
                      id="btnradio7"
                      autoComplete="on"
                      checked
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="btnradio7"
                    >
                      Yes
                    </label>
                    <input
                      type="radio"
                      className="btn-check"
                      name="editportal"
                      id="btnradio8"
                      autoComplete="off"
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="btnradio8"
                    >
                      No
                    </label>
                  </div>
                </div>

                <div className="col-4  mb-1">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Push to HHA Exchange
                  </label>
                  <div
                    className="btn-group btn-group-sm"
                    role="group"
                    aria-label="Basic radio toggle button group"
                  >
                    <input
                      type="radio"
                      className="btn-check"
                      name="editpushtohha"
                      id="btnradio9"
                      autoComplete="off"
                      checked
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="btnradio9"
                    >
                      Yes
                    </label>
                    <input
                      type="radio"
                      className="btn-check"
                      name="editpushtohha"
                      id="btnradio10"
                      autoComplete="on"
                    />
                    <label
                      className="btn btn-outline-primary"
                      htmlFor="btnradio10"
                    >
                      No
                    </label>
                  </div>
                </div>
                <div className="col-4  mb-1">
                  <label className="form-label mb-0 text-dark ft-14 ">
                    Form to be Used
                  </label>
                  <div className="form-select-new">
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                    >
                      <option selected>Select Form</option>
                      <option value="1">EVV</option>
                      <option value="2">Annual Health Assessment</option>
                      <option value="2">Flu</option>
                    </select>
                  </div>
                </div>
                <div className="col-4  mb-1">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Compliance Type
                  </label>
                  <select
                    className="form-select form-select-sm"
                    id="editcomplianceType"
                    aria-label="Default select example"
                  >
                    <option>Select Compliance Type</option>
                    <option value="1" selected>
                      Medical{" "}
                    </option>
                    <option value="2">Other</option>
                    <option value="3">N/A</option>
                  </select>
                </div>
                <div className="col-4  mb-1">
                  <label className="form-label mb-0 text-dark ft-14 d-block">
                    Manual Approval <span className="text-red-500">*</span>{" "}
                  </label>
                  <select
                    className="form-select form-select-sm"
                    aria-label="Default select example"
                  >
                    <option>Select Manual Automatic</option>
                    <option value="1" selected>
                      Yes{" "}
                    </option>
                    <option value="2">No</option>
                  </select>
                </div>
                <div className="col-12">
                  <div className="compliance-content-block1 hidden bg-light px-2 py-2 mt-2 border">
                    <div className="row">
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Compliance Item to be Updated
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Medical ID</option>
                            <option value="1">ASF52A859</option>
                            <option value="2">POQ52A859</option>
                            <option value="2">YUI52A885</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Performed/Completed Date
                        </label>
                        <input
                          className="input-date-new form-control"
                          type="text"
                          name="daterange"
                          value=""
                        />
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Result
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Result</option>
                            <option value="1">Result One</option>
                            <option value="2">Result Two</option>
                            <option value="2">Result Three</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Comments
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Comments</option>
                            <option value="1">Comments One</option>
                            <option value="2">Comments Two</option>
                            <option value="2">Comments Three</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="other-content-block1 hidden bg-light px-2 py-2 mt-2 border">
                    <div className="row">
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Date Preformed
                        </label>
                        <input
                          className="input-date-new form-control"
                          type="text"
                          name="daterange"
                          value=""
                        />
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Result
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Result</option>
                            <option value="1">Result One</option>
                            <option value="2">Result Two</option>
                            <option value="2">Result Three</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Score
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Score</option>
                            <option value="1">Score One</option>
                            <option value="2">Score Two</option>
                            <option value="2">Score Three</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-6 mb-2">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Notes
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Notes</option>
                            <option value="1">Notes One</option>
                            <option value="2">Notes Two</option>
                            <option value="2">Notes Three</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <h3 className="ft-w600 bg-white heading-api-title text-dark ft-18 mt-2 mb-0">
                  Notification Settings
                </h3>
                <div className="col-12">
                  <div className="other-content-block bg-light px-2 py-2 border">
                    <div className="row">
                      <div className="col-4  mb-1">
                        <label className="form-label mb-0 text-dark ft-14 d-block">
                          Alert caregiver when coming due
                        </label>
                        <div
                          className="btn-group btn-group-sm"
                          role="group"
                          aria-label="Basic radio toggle button group"
                        >
                          <input
                            type="radio"
                            className="btn-check"
                            name="editalertCaregiver"
                            id="btnradio11"
                            autoComplete="off"
                            checked
                          />
                          <label
                            className="btn btn-outline-primary"
                            htmlFor="btnradio11"
                          >
                            Yes
                          </label>
                          <input
                            type="radio"
                            className="btn-check"
                            name="editalertCaregiver"
                            id="btnradio12"
                            autoComplete="on"
                          />
                          <label
                            className="btn btn-outline-primary"
                            htmlFor="btnradio12"
                          >
                            No
                          </label>
                        </div>
                      </div>
                      <div className="col-4  mb-1">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          How many days before?
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Days</option>
                            <option value="1">7</option>
                            <option value="2">30</option>
                            <option value="2">90</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-4  mb-1">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Frequency if not Completed
                        </label>
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select Frequency</option>
                            <option value="1">Weekly</option>
                            <option value="2">Bi-Weekly</option>
                            <option value="2">Monthly </option>
                          </select>
                        </div>
                      </div>
                      <div className="col-12  mb-1">
                        <label className="form-label mb-0 text-dark ft-14 ">
                          Message
                        </label>
                        <textarea
                          rows="4"
                          className="form-control p-2"
                          name="comment"
                          placeholder="Message"
                        ></textarea>
                      </div>
                    </div>
                  </div>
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
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* <!--modal end--> */}
    </>
  );
}
