import React from "react";
import NavTop from "../../NavTop/NavTop";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
// import Pagination from "../../../../Pagination/Pagination";

export default function OnboardingManagement() {
  return (
    <>
      <UseTitle formattedTitle="Onboarding Mnagement | Recruiting Onboarding System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          {/*main contanet start*/}
          <div className="container-fluid">
            {/* search filter start */}
            <div className="card mb-3 mt-3">
              <div
                className="card-body accordion accordion-flush sm-pad p-0"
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
                          <label className="mb-0" htmlFor="category">
                            Submitted Date From
                          </label>
                          <input
                            className="form-control form-control-sm w-100 w-100"
                            type="text"
                            name="birthday"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="category">
                            Submitted Date To
                          </label>
                          <input
                            className="form-control form-control-sm w-100 w-100"
                            type="text"
                            name="birthday"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="category">
                            Application Name/Phone
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                          />
                        </div>
                        <div className="col-xl-2  col-sm-6  mb-1">
                          <label className="mb-0" htmlFor="category">
                            Locations
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                          />
                        </div>
                        <div className="col-xl-2  col-sm-6  mb-1">
                          <label className="mb-0" htmlFor="category">
                            Job Source
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                          />
                        </div>
                        <div className="col-xl-2  col-sm-6  mb-1">
                          <label className="mb-0" htmlFor="category">
                            Campaign
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="category">
                            Type
                          </label>
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>Training</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1 ">
                          <label className="mb-0" htmlFor="category">
                            Status
                          </label>
                          <input
                            type="text"
                            className="px-2 form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="category">
                            Discipline
                          </label>
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="category">
                            Recruiter
                          </label>
                          <input
                            type="text"
                            className="px-2 form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">Onboarder</label>
                          <input
                            className="form-control form-control-sm w-100 w-100 input-daterange-datepicker"
                            type="text"
                            name="daterange"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="category">
                            HR
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">HHA School</label>
                          <input
                            className="form-control form-control-sm w-100 w-100 input-daterange-datepicker"
                            type="text"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="category">
                            VIP
                          </label>
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">
                            Candidate Type
                          </label>
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">
                            Papervision Pushed
                          </label>
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">Company</label>
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">
                            Last Contact Date
                          </label>
                          <input
                            className="form-control form-control-sm w-100 w-100 input-daterange-datepicker"
                            type="text"
                            name="daterange"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">Followup</label>
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>All</option>
                          </select>
                        </div>
                        <div className="col-xl-1 col-sm-6 mb-1">
                          <label className="form-label mb-0">Zip</label>
                          <input
                            className="form-control form-select-sm input-daterange-datepicker"
                            type="text"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="form-label mb-0">Language</label>
                          <select
                            className="form-select form-select-sm default-select default-select1  dashboard-select-2 h-auto wide"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option value={1}>All</option>
                            <option value={1}>English</option>
                            <option value={1}>Spanish</option>
                            <option value={1}>Italian</option>
                          </select>
                        </div>
                        <div className="col-xl-auto col-sm-6 pt-3">
                          <div>
                            <button
                              type="submit"
                              className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                            >
                              Filter
                            </button>
                            &nbsp;&nbsp;
                            <button
                              type="submit"
                              className="btn btn-danger btn-danger-new btn-sm fs-13"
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
            {/* search filter end */}
            {/* above table section start */}
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>ID</th>
                            <th>Recieved</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Location</th>
                            <th>Onboarder</th>
                            <th>Recruiter</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th className="text-center width-action-block w-230">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="bg-green">
                            <td>12345</td>
                            <td>
                              09/18/24
                              <br />
                              10:44 AM
                            </td>
                            <td>Lara Pace</td>
                            <td>347-485-1234</td>
                            <td>NewYork</td>
                            <td>Sam Lui</td>
                            <td>Sam Lui</td>
                            <td>Type1</td>
                            <td>Lead Applicant Hired</td>
                            <td rowSpan={2} className="sm-btn text-end">
                              <button
                                type="button"
                                className="btn btn-success  btn-success-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="  ri-pencil-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className=" ri-close-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new text-white btn-sm me-1"
                                data-tooltip="List"
                              >
                                {" "}
                                <i className="ri-file-list-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info  btn-primary text-white btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-keyboard-box-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="  ri-chat-1-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new text-white btn-sm me-1"
                                data-tooltip="Phone"
                              >
                                <i className=" bx bxs-phone label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className=" ri-mail-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark  btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-focus-2-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-dark  btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-anticlockwise-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-success  btn-success-new  btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className="ri-star-s-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-dark  btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-arrow-left-fill label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td colSpan={9}>
                              <div
                                className=" accordion accordion-flush sm-pad p-0"
                                id="accordionFlushExampleP"
                              >
                                <div className="accordion-item ">
                                  <div
                                    className="accordion-header"
                                    id="flush-headingP"
                                  >
                                    <button
                                      className="accordion-button p-1 bg-info-subtle collapsed pading-filter-heading border"
                                      type="button"
                                      data-bs-toggle="collapse"
                                      data-bs-target="#flush-collapseP"
                                      aria-expanded="false"
                                      aria-controls="flush-collapseP"
                                    >
                                      <h4 className="mb-0 fw-medium fs-16">
                                        Document
                                      </h4>
                                    </button>
                                  </div>
                                  <div
                                    id="flush-collapseP"
                                    className="accordion-collapse visible collapse"
                                    aria-labelledby="flush-headingP"
                                    data-bs-parent="#accordionFlushExampleP"
                                  >
                                    <div className="accordion-body">
                                      <table className="table  table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                        <tbody>
                                          <tr className="bg-green">
                                            <td>ID F</td>
                                            <td>ID B</td>
                                            <td>SSN F</td>
                                            <td>SSN B</td>
                                            <td>Ref 1</td>
                                            <td>Ref 2</td>
                                            <td>Cert</td>
                                            <td>Rubella</td>
                                            <td>Rubeola</td>
                                            <td>Drug T</td>
                                            <td>PPD/Q</td>
                                            <td>xRay</td>
                                            <td>Flu 5</td>
                                            <td>MMR1</td>
                                            <td>MMR2</td>
                                            <td>CovidVaccine</td>
                                            <td>I9 F</td>
                                            <td>I9 B</td>
                                            <td>EAC</td>
                                            <td>GC</td>
                                            <td>HCR</td>
                                            <td>Physical</td>
                                            <td>All Docs</td>
                                            <td>DirecD</td>
                                            <td>EmpV</td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                          <tr className="bg-green">
                            <td>56789</td>
                            <td>
                              09/18/24
                              <br />
                              10:44 AM
                            </td>
                            <td>Sam</td>
                            <td>347-485-1235</td>
                            <td>NewYork</td>
                            <td>Roger</td>
                            <td>Roger</td>
                            <td>Type2</td>
                            <td>Lead Applicant Hired</td>
                            <td rowSpan={2} className="sm-btn text-end">
                              <button
                                type="button"
                                className="btn btn-success  btn-success-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="  ri-pencil-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className=" ri-close-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new text-white btn-sm me-1"
                                data-tooltip="List"
                              >
                                {" "}
                                <i className="ri-file-list-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info  btn-primary text-white btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-keyboard-box-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="  ri-chat-1-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new text-white btn-sm me-1"
                                data-tooltip="Phone"
                              >
                                <i className=" bx bxs-phone label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className=" ri-mail-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark  btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-focus-2-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-dark  btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-anticlockwise-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-success  btn-success-new  btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className="ri-star-s-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-dark  btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-arrow-left-fill label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td colSpan={9}>
                              <div
                                className=" accordion accordion-flush sm-pad p-0"
                                id="accordionFlushExampleP2"
                              >
                                <div className="accordion-item ">
                                  <div
                                    className="accordion-header"
                                    id="flush-headingP2"
                                  >
                                    <button
                                      className="accordion-button p-1 bg-info-subtle collapsed pading-filter-heading border"
                                      type="button"
                                      data-bs-toggle="collapse"
                                      data-bs-target="#flush-collapseP2"
                                      aria-expanded="false"
                                      aria-controls="flush-collapseP2"
                                    >
                                      <h5 className="mb-0 fw-medium fs-16">
                                        Document
                                      </h5>
                                    </button>
                                  </div>
                                  <div
                                    id="flush-collapseP2"
                                    className="accordion-collapse visible collapse"
                                    aria-labelledby="flush-headingP"
                                    data-bs-parent="#accordionFlushExampleP"
                                  >
                                    <div className="accordion-body">
                                      <table className="table  table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                        <tbody>
                                          <tr className="bg-green">
                                            <td>ID F</td>
                                            <td>ID B</td>
                                            <td>SSN F</td>
                                            <td>SSN B</td>
                                            <td>Ref 1</td>
                                            <td>Ref 2</td>
                                            <td>Cert</td>
                                            <td>Rubella</td>
                                            <td>Rubeola</td>
                                            <td>Drug T</td>
                                            <td>PPD/Q</td>
                                            <td>xRay</td>
                                            <td>Flu 5</td>
                                            <td>MMR1</td>
                                            <td>MMR2</td>
                                            <td>CovidVaccine</td>
                                            <td>I9 F</td>
                                            <td>I9 B</td>
                                            <td>EAC</td>
                                            <td>GC</td>
                                            <td>HCR</td>
                                            <td>Physical</td>
                                            <td>All Docs</td>
                                            <td>DirecD</td>
                                            <td>EmpV</td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                          <tr className="bg-green">
                            <td>89541</td>
                            <td>
                              10/25/24
                              <br />
                              12:00 PM
                            </td>
                            <td>Joseph</td>
                            <td>325-2514-9652</td>
                            <td>Illinois</td>
                            <td>Jack</td>
                            <td>Jack</td>
                            <td>Type3</td>
                            <td>Lead Applicant Hired</td>
                            <td rowSpan={2} className="sm-btn text-end">
                              <button
                                type="button"
                                className="btn btn-success  btn-success-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="  ri-pencil-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className=" ri-close-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new text-white btn-sm me-1"
                                data-tooltip="List"
                              >
                                {" "}
                                <i className="ri-file-list-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info  btn-primary text-white btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-keyboard-box-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="  ri-chat-1-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new text-white btn-sm me-1"
                                data-tooltip="Phone"
                              >
                                <i className=" bx bxs-phone label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className=" ri-mail-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark  btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-focus-2-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-dark  btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-anticlockwise-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-success  btn-success-new  btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className="ri-star-s-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-dark  btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-arrow-left-fill label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td colSpan={9}>
                              <div
                                className=" accordion accordion-flush sm-pad p-0"
                                id="accordionFlushExampleP3"
                              >
                                <div className="accordion-item ">
                                  <div
                                    className="accordion-header"
                                    id="flush-headingP3"
                                  >
                                    <button
                                      className="accordion-button p-1 bg-info-subtle collapsed pading-filter-heading border"
                                      type="button"
                                      data-bs-toggle="collapse"
                                      data-bs-target="#flush-collapseP3"
                                      aria-expanded="false"
                                      aria-controls="flush-collapseP3"
                                    >
                                      <h5 className="mb-0 fw-medium fs-16">
                                        Document
                                      </h5>
                                    </button>
                                  </div>
                                  <div
                                    id="flush-collapseP3"
                                    className="accordion-collapse visible collapse"
                                    aria-labelledby="flush-headingP2"
                                    data-bs-parent="#accordionFlushExampleP2"
                                  >
                                    <div className="accordion-body">
                                      <table className="table  table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                        <tbody>
                                          <tr className="bg-green">
                                            <td>ID F</td>
                                            <td>ID B</td>
                                            <td>SSN F</td>
                                            <td>SSN B</td>
                                            <td>Ref 1</td>
                                            <td>Ref 2</td>
                                            <td>Cert</td>
                                            <td>Rubella</td>
                                            <td>Rubeola</td>
                                            <td>Drug T</td>
                                            <td>PPD/Q</td>
                                            <td>xRay</td>
                                            <td>Flu 5</td>
                                            <td>MMR1</td>
                                            <td>MMR2</td>
                                            <td>CovidVaccine</td>
                                            <td>I9 F</td>
                                            <td>I9 B</td>
                                            <td>EAC</td>
                                            <td>GC</td>
                                            <td>HCR</td>
                                            <td>Physical</td>
                                            <td>All Docs</td>
                                            <td>DirecD</td>
                                            <td>EmpV</td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                          <tr className="bg-green">
                            <td>96531</td>
                            <td>
                              11/22/24
                              <br />
                              10:00 AM
                            </td>
                            <td>Max</td>
                            <td>325-2514-96522</td>
                            <td>Illinois</td>
                            <td>Sam</td>
                            <td>Sam</td>
                            <td>Type4</td>
                            <td>Lead Applicant Hired</td>
                            <td rowSpan={2} className="sm-btn text-end">
                              <button
                                type="button"
                                className="btn btn-success  btn-success-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="  ri-pencil-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className=" ri-close-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new text-white btn-sm me-1"
                                data-tooltip="List"
                              >
                                {" "}
                                <i className="ri-file-list-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info  btn-primary text-white btn-sm me-1"
                                data-tooltip="Log"
                              >
                                <i className="ri-keyboard-box-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn6 btn-sm me-1"
                                data-tooltip="Chat"
                              >
                                <i className="  ri-chat-1-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new text-white btn-sm me-1"
                                data-tooltip="Phone"
                              >
                                <i className=" bx bxs-phone label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm me-1"
                                data-tooltip="Email"
                              >
                                <i className=" ri-mail-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn7 btn-sm me-1"
                                data-tooltip="Print"
                              >
                                <i className="ri-printer-line label-icon align-middle text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn8 btn-dark  btn-sm me-1"
                                data-tooltip="View"
                              >
                                <i className="ri-focus-2-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-dark  btn-sm me-1"
                                data-tooltip="Merge"
                              >
                                <i className="ri-anticlockwise-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-success  btn-success-new  btn-sm me-1"
                                data-tooltip="VIP"
                              >
                                <i className="ri-star-s-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-dark  btn-sm me-1"
                                data-tooltip="Push to HHA"
                              >
                                <i className="ri-arrow-left-fill label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td colSpan={9}>
                              <div
                                className=" accordion accordion-flush sm-pad p-0"
                                id="accordionFlushExampleP3"
                              >
                                <div className="accordion-item ">
                                  <div
                                    className="accordion-header"
                                    id="flush-headingP4"
                                  >
                                    <button
                                      className="accordion-button p-1 bg-info-subtle collapsed pading-filter-heading border"
                                      type="button"
                                      data-bs-toggle="collapse"
                                      data-bs-target="#flush-collapseP4"
                                      aria-expanded="false"
                                      aria-controls="flush-collapseP4"
                                    >
                                      <h5 className="mb-0 fw-medium fs-16">
                                        Document
                                      </h5>
                                    </button>
                                  </div>
                                  <div
                                    id="flush-collapseP4"
                                    className="accordion-collapse visible collapse"
                                    aria-labelledby="flush-headingP3"
                                    data-bs-parent="#accordionFlushExampleP3"
                                  >
                                    <div className="accordion-body">
                                      <table className="table  table-bordered table-responsive-sm table-sm mb-0 text-dark">
                                        <tbody>
                                          <tr className="bg-green">
                                            <td>ID F</td>
                                            <td>ID B</td>
                                            <td>SSN F</td>
                                            <td>SSN B</td>
                                            <td>Ref 1</td>
                                            <td>Ref 2</td>
                                            <td>Cert</td>
                                            <td>Rubella</td>
                                            <td>Rubeola</td>
                                            <td>Drug T</td>
                                            <td>PPD/Q</td>
                                            <td>xRay</td>
                                            <td>Flu 5</td>
                                            <td>MMR1</td>
                                            <td>MMR2</td>
                                            <td>CovidVaccine</td>
                                            <td>I9 F</td>
                                            <td>I9 B</td>
                                            <td>EAC</td>
                                            <td>GC</td>
                                            <td>HCR</td>
                                            <td>Physical</td>
                                            <td>All Docs</td>
                                            <td>DirecD</td>
                                            <td>EmpV</td>
                                          </tr>
                                        </tbody>
                                      </table>
                                    </div>
                                  </div>
                                </div>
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
        </div>
        {/* End Page-content */}
      </div>
    </>
  );
}
