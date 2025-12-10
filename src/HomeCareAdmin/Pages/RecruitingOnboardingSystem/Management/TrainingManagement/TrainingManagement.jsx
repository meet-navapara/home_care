import React from "react";
import NavTop from "../../NavTop/NavTop";
// import Pagination from "../../../../Pagination/Pagination";
import { useState } from "react";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";

export default function TrainingManagement() {
  const [activeButtons, setActiveButtons] = useState({});
  const [tableVisibility, setTableVisibility] = useState({});

  // Function to handle button click for content toggle
  const handleFlipClick = (targetId) => {
    setActiveButtons((prev) => ({
      ...prev,
      [targetId]: !prev[targetId], // Toggle state
    }));
  };

  // Function to handle table toggle
  const handleTableToggle = (targetId) => {
    setTableVisibility((prev) => ({
      ...prev,
      [targetId]: !prev[targetId], // Toggle state
    }));
  };

  return (
    <>
      <UseTitle formattedTitle="Training Mnagement | Recruiting Onboarding System" />
      <div className="main-content">
        <div className="page-content pb-[35px] ">
          {/*main contanet start*/}
          <div className="container-fluid">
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
                      <div className="row gy-1 align-items-center">
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Submitted Date
                          </label>
                          <input
                            className="form-control form-control-sm w-100 w-100 input-daterange-datepicker"
                            type="text"
                            name="daterange"
                            defaultValue="01/01/2024 - 03/15/2024"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Application Name/Phone
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Location
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Job Source
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Campaign
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Type
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option>Onboarder</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Status
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option>Active</option>
                            <option>Pending</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Discpline
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select</option>
                            <option>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Recruiter
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Onboarder
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            HR
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            HHA School
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            VIP
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select</option>
                            <option>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Candidate Type
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select</option>
                            <option>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Company
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select</option>
                            <option>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Last Contract Date
                          </label>
                          <input
                            className="form-control form-control-sm w-100 w-100"
                            type="text"
                            name="birthday"
                            defaultValue="10/10/2024"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Followup
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select</option>
                            <option>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Zip
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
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
                            <option>Select</option>
                            <option>English</option>
                            <option>Spanish</option>
                            <option>Italian</option>
                          </select>
                        </div>
                        <div className="col-xl-auto col-sm-6">
                          <div className="pt-18">
                            <button
                              type="submit"
                              className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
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
            <div className="d-block justify-content-between align-items-center mb-2">
              <div className="text-end">
                <a
                  className="btn btn-primary btn-primary-new ft-13 text-white btn-padding"
                  href="#;"
                >
                  <i className="ri-add-line label-icon align-middle" /> Add New
                  Training
                </a>
              </div>
            </div>
            {/* search filter end */}
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-tickets table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className>
                          <tr className="bg-green">
                            <th />
                            <th>ID</th>
                            <th>Date Recieved</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Location </th>
                            <th>Recruiter</th>
                            <th>Jobsource</th>
                            <th>HHA</th>
                            <th>Campaign</th>
                            <th>Type</th>
                            <th>Company</th>
                            <th>Status</th>
                            <th className="w-230 text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-white">
                            <td>
                              <i
                                data-target="agencyOfficeTable1"
                                className="ri-add-line ShowDataRecruManagement showTableBody"
                              />
                            </td>
                            <td>1234556</td>
                            <td>12/10/24 - 10:25 AM</td>
                            <td>Michael Jones</td>
                            <td>(555) 234-5678</td>
                            <td>Brooklyn</td>
                            <td>Robert Brown</td>
                            <td>Patricia Williams</td>
                            <td>N/A</td>
                            <td>Campaign 1</td>
                            <td>Type 1</td>
                            <td>Home Care</td>
                            <td>
                              <span className="badge rounded-pill  bg-success fs-12 fw-normal">
                                Completed
                              </span>
                            </td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm text-white me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm text-white me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="List"
                              >
                                <i className="ri-file-list-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-login-box-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="ri-chat-1-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm  me-1"
                              >
                                <i className="ri-phone-fill text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className="ri-mail-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-eye-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn10 btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-merge-cells-horizontal text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn11 btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className=" ri-star-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn12 btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-send-plane-line text-white" />
                              </button>
                            </td>
                          </tr>
                          <tr className="bg-white">
                            <td colSpan={14} className="p-0">
                              <div
                                className="d-none p-1"
                                id="agencyOfficeTable1"
                              >
                                <table className="table table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                  <thead>
                                    <tr className="bg-green">
                                      <th>ID F</th>
                                      <th>ID B</th>
                                      <th>SSN F</th>
                                      <th>SSN B</th>
                                      <th>Ref 1</th>
                                      <th>Ref 2</th>
                                      <th>Cert</th>
                                      <th>Rubella</th>
                                      <th>Rubeola</th>
                                      <th>Drug T</th>
                                      <th>PPD/Q</th>
                                      <th>xRay</th>
                                      <th>Flu 5</th>
                                      <th>MMR1</th>
                                      <th>MMR2</th>
                                      <th>CovidVaccine</th>
                                      <th>I9 F</th>
                                      <th>I9 B</th>
                                      <th>EAC</th>
                                      <th>GC</th>
                                      <th>HCR</th>
                                      <th>Physical</th>
                                      <th>All Docs</th>
                                      <th>DirecD</th>
                                      <th>EmpV</th>
                                      <th className="list-btn-p">
                                        <button
                                          type="button"
                                          className="btn mb-1 btn-primary btn-primary-new  btn-sm"
                                          data-tooltip="Download Docs"
                                        >
                                          <i className="ri-file-download-line label-icon align-middle" />
                                        </button>
                                        <button
                                          type="button"
                                          className="btn btn-danger btn-danger-new btn-sm"
                                          data-tooltip="Upload Docs"
                                        >
                                          <i className="ri-file-upload-line label-icon align-middle" />
                                        </button>
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td colSpan={26} className="text-center">
                                        No Data
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </td>
                          </tr>
                          <tr className="bg-light">
                            <td>
                              <i
                                data-target="agencyOfficeTable2"
                                className="ri-add-line ShowDataRecruManagement showTableBody"
                              />
                            </td>
                            <td>1234556</td>
                            <td>12/10/24 - 10:25 AM</td>
                            <td>Michael Jones</td>
                            <td>(555) 234-5678</td>
                            <td>Brooklyn</td>
                            <td>Robert Brown</td>
                            <td>Patricia Williams</td>
                            <td>N/A</td>
                            <td>Campaign 1</td>
                            <td>Type 1</td>
                            <td>Home Care</td>
                            <td>
                              <span className="badge rounded-pill  bg-success fs-12 fw-normal">
                                Completed
                              </span>
                            </td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm text-white me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm text-white me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="List"
                              >
                                <i className="ri-file-list-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-login-box-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="ri-chat-1-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm  me-1"
                              >
                                <i className="ri-phone-fill text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className="ri-mail-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-eye-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn10 btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-merge-cells-horizontal text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn11 btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className=" ri-star-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn12 btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-send-plane-line text-white" />
                              </button>
                            </td>
                          </tr>
                          <tr className="bg-light">
                            <td colSpan={14} className="p-0">
                              <div
                                className="d-none p-1"
                                id="agencyOfficeTable2"
                              >
                                <table className="table table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                  <thead>
                                    <tr className="bg-green">
                                      <th>ID F</th>
                                      <th>ID B</th>
                                      <th>SSN F</th>
                                      <th>SSN B</th>
                                      <th>Ref 1</th>
                                      <th>Ref 2</th>
                                      <th>Cert</th>
                                      <th>Rubella</th>
                                      <th>Rubeola</th>
                                      <th>Drug T</th>
                                      <th>PPD/Q</th>
                                      <th>xRay</th>
                                      <th>Flu 5</th>
                                      <th>MMR1</th>
                                      <th>MMR2</th>
                                      <th>CovidVaccine</th>
                                      <th>I9 F</th>
                                      <th>I9 B</th>
                                      <th>EAC</th>
                                      <th>GC</th>
                                      <th>HCR</th>
                                      <th>Physical</th>
                                      <th>All Docs</th>
                                      <th>DirecD</th>
                                      <th>EmpV</th>
                                      <th className="list-btn-p">
                                        <button
                                          type="button"
                                          className="btn mb-1 btn-primary btn-primary-new  btn-sm"
                                          data-tooltip="Download Docs"
                                        >
                                          <i className="ri-file-download-line label-icon align-middle" />
                                        </button>
                                        <button
                                          type="button"
                                          className="btn btn-danger btn-danger-new btn-sm"
                                          data-tooltip="Upload Docs"
                                        >
                                          <i className="ri-file-upload-line label-icon align-middle" />
                                        </button>
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td colSpan={26} className="text-center">
                                        No Data
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </td>
                          </tr>
                          <tr className="bg-white">
                            <td>
                              <i
                                data-target="agencyOfficeTable3"
                                className="ri-add-line ShowDataRecruManagement showTableBody"
                              />
                            </td>
                            <td>1234556</td>
                            <td>12/10/24 - 10:25 AM</td>
                            <td>Michael Jones</td>
                            <td>(555) 234-5678</td>
                            <td>Brooklyn</td>
                            <td>Robert Brown</td>
                            <td>Patricia Williams</td>
                            <td>N/A</td>
                            <td>Campaign 1</td>
                            <td>Type 1</td>
                            <td>Home Care</td>
                            <td>
                              <span className="badge rounded-pill  bg-success fs-12 fw-normal">
                                Completed
                              </span>
                            </td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm text-white me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm text-white me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="List"
                              >
                                <i className="ri-file-list-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-login-box-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="ri-chat-1-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm  me-1"
                              >
                                <i className="ri-phone-fill text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className="ri-mail-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-eye-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn10 btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-merge-cells-horizontal text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn11 btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className=" ri-star-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn12 btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-send-plane-line text-white" />
                              </button>
                            </td>
                          </tr>
                          <tr className="bg-white">
                            <td colSpan={14} className="p-0">
                              <div
                                className="d-none p-1"
                                id="agencyOfficeTable3"
                              >
                                <table className="table table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                  <thead>
                                    <tr className="bg-green">
                                      <th>ID F</th>
                                      <th>ID B</th>
                                      <th>SSN F</th>
                                      <th>SSN B</th>
                                      <th>Ref 1</th>
                                      <th>Ref 2</th>
                                      <th>Cert</th>
                                      <th>Rubella</th>
                                      <th>Rubeola</th>
                                      <th>Drug T</th>
                                      <th>PPD/Q</th>
                                      <th>xRay</th>
                                      <th>Flu 5</th>
                                      <th>MMR1</th>
                                      <th>MMR2</th>
                                      <th>CovidVaccine</th>
                                      <th>I9 F</th>
                                      <th>I9 B</th>
                                      <th>EAC</th>
                                      <th>GC</th>
                                      <th>HCR</th>
                                      <th>Physical</th>
                                      <th>All Docs</th>
                                      <th>DirecD</th>
                                      <th>EmpV</th>
                                      <th className="list-btn-p">
                                        <button
                                          type="button"
                                          className="btn mb-1 btn-primary btn-primary-new  btn-sm"
                                          data-tooltip="Download Docs"
                                        >
                                          <i className="ri-file-download-line label-icon align-middle" />
                                        </button>
                                        <button
                                          type="button"
                                          className="btn btn-danger btn-danger-new btn-sm"
                                          data-tooltip="Upload Docs"
                                        >
                                          <i className="ri-file-upload-line label-icon align-middle" />
                                        </button>
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td colSpan={26} className="text-center">
                                        No Data
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </td>
                          </tr>
                          <tr className="bg-light">
                            <td>
                              <i
                                data-target="agencyOfficeTable4"
                                className="ri-add-line ShowDataRecruManagement showTableBody"
                              />
                            </td>
                            <td>1234556</td>
                            <td>12/10/24 - 10:25 AM</td>
                            <td>Michael Jones</td>
                            <td>(555) 234-5678</td>
                            <td>Brooklyn</td>
                            <td>Robert Brown</td>
                            <td>Patricia Williams</td>
                            <td>N/A</td>
                            <td>Campaign 1</td>
                            <td>Type 1</td>
                            <td>Home Care</td>
                            <td>
                              <span className="badge rounded-pill  bg-success fs-12 fw-normal">
                                Completed
                              </span>
                            </td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm text-white me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm text-white me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="List"
                              >
                                <i className="ri-file-list-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-login-box-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="ri-chat-1-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm  me-1"
                              >
                                <i className="ri-phone-fill text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className="ri-mail-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-eye-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn10 btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-merge-cells-horizontal text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn11 btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className=" ri-star-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn12 btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-send-plane-line text-white" />
                              </button>
                            </td>
                          </tr>
                          <tr className="bg-light">
                            <td colSpan={14} className="p-0">
                              <div
                                className="d-none p-1"
                                id="agencyOfficeTable4"
                              >
                                <table className="table table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                  <thead>
                                    <tr className="bg-green">
                                      <th>ID F</th>
                                      <th>ID B</th>
                                      <th>SSN F</th>
                                      <th>SSN B</th>
                                      <th>Ref 1</th>
                                      <th>Ref 2</th>
                                      <th>Cert</th>
                                      <th>Rubella</th>
                                      <th>Rubeola</th>
                                      <th>Drug T</th>
                                      <th>PPD/Q</th>
                                      <th>xRay</th>
                                      <th>Flu 5</th>
                                      <th>MMR1</th>
                                      <th>MMR2</th>
                                      <th>CovidVaccine</th>
                                      <th>I9 F</th>
                                      <th>I9 B</th>
                                      <th>EAC</th>
                                      <th>GC</th>
                                      <th>HCR</th>
                                      <th>Physical</th>
                                      <th>All Docs</th>
                                      <th>DirecD</th>
                                      <th>EmpV</th>
                                      <th className="list-btn-p">
                                        <button
                                          type="button"
                                          className="btn mb-1 btn-primary btn-primary-new  btn-sm"
                                          data-tooltip="Download Docs"
                                        >
                                          <i className="ri-file-download-line label-icon align-middle" />
                                        </button>
                                        <button
                                          type="button"
                                          className="btn btn-danger btn-danger-new btn-sm"
                                          data-tooltip="Upload Docs"
                                        >
                                          <i className="ri-file-upload-line label-icon align-middle" />
                                        </button>
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td colSpan={26} className="text-center">
                                        No Data
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
                            </td>
                          </tr>
                          <tr className="bg-white">
                            <td>
                              <i
                                data-target="agencyOfficeTable5"
                                className="ri-add-line ShowDataRecruManagement showTableBody"
                              />
                            </td>
                            <td>1234556</td>
                            <td>12/10/24 - 10:25 AM</td>
                            <td>Michael Jones</td>
                            <td>(555) 234-5678</td>
                            <td>Brooklyn</td>
                            <td>Robert Brown</td>
                            <td>Patricia Williams</td>
                            <td>N/A</td>
                            <td>Campaign 1</td>
                            <td>Type 1</td>
                            <td>Home Care</td>
                            <td>
                              <span className="badge rounded-pill  bg-success fs-12 fw-normal">
                                Completed
                              </span>
                            </td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm text-white me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm text-white me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="List"
                              >
                                <i className="ri-file-list-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-login-box-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="ri-chat-1-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm  me-1"
                              >
                                <i className="ri-phone-fill text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className="ri-mail-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-eye-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn10 btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-merge-cells-horizontal text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn11 btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className=" ri-star-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn12 btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-send-plane-line text-white" />
                              </button>
                            </td>
                          </tr>
                          <tr className="bg-white">
                            <td colSpan={14} className="p-0">
                              <div
                                className="d-none p-1"
                                id="agencyOfficeTable5"
                              >
                                <table className="table table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                  <thead>
                                    <tr className="bg-green">
                                      <th>ID F</th>
                                      <th>ID B</th>
                                      <th>SSN F</th>
                                      <th>SSN B</th>
                                      <th>Ref 1</th>
                                      <th>Ref 2</th>
                                      <th>Cert</th>
                                      <th>Rubella</th>
                                      <th>Rubeola</th>
                                      <th>Drug T</th>
                                      <th>PPD/Q</th>
                                      <th>xRay</th>
                                      <th>Flu 5</th>
                                      <th>MMR1</th>
                                      <th>MMR2</th>
                                      <th>CovidVaccine</th>
                                      <th>I9 F</th>
                                      <th>I9 B</th>
                                      <th>EAC</th>
                                      <th>GC</th>
                                      <th>HCR</th>
                                      <th>Physical</th>
                                      <th>All Docs</th>
                                      <th>DirecD</th>
                                      <th>EmpV</th>
                                      <th className="list-btn-p">
                                        <button
                                          type="button"
                                          className="btn mb-1 btn-primary btn-primary-new  btn-sm"
                                          data-tooltip="Download Docs"
                                        >
                                          <i className="ri-file-download-line label-icon align-middle" />
                                        </button>
                                        <button
                                          type="button"
                                          className="btn btn-danger btn-danger-new btn-sm"
                                          data-tooltip="Upload Docs"
                                        >
                                          <i className="ri-file-upload-line label-icon align-middle" />
                                        </button>
                                      </th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    <tr>
                                      <td colSpan={26} className="text-center">
                                        No Data
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </div>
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
            {/* container-fluid */}
          </div>
          <footer className="footer">
            <div className="container-fluid">
              <div className="row">
                <div className="col-sm-6">© Home Care Tool Box.</div>
              </div>
            </div>
          </footer>
        </div>
        {/* End Page-content */}
      </div>
    </>
  );
}
