import React from "react";
import IncidentTrackingNavbar from "./IncidentTrackingNavbar";
import { Link } from "react-router-dom";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function IncidentTrackingTracking() {
  return (
    <>
      <UseTitle formattedTitle="Incident Tracking | Incident Tracking" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row">
              <div className="col-xxl-12">
                <div className="card mt-3 mb-3">
                  <div
                    className="card-body accordion visible accordion-flush p-0"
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
                        className="accordion-collapse collapse"
                        aria-labelledby="flush-heading2"
                        data-bs-parent="#accordionFlushExample"
                      >
                        <div className="accordion-body">
                          <div className="row gy-2">
                            <div className="col-xl-3 col-sm-6 mb-1">
                              <label className="mb-0" htmlFor="category">
                                Patient Name
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-sm w-100 w-100"
                                id="exampleFormControlInput1"
                              />
                            </div>
                            <div className="col-xl-3 col-sm-6 mb-1">
                              <label className="mb-0" htmlFor="category">
                                Patient ID
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-sm w-100 w-100"
                                id="exampleFormControlInput1"
                              />
                            </div>
                            <div className="col-xl-3 col-sm-6 mb-1">
                              <label className="mb-0" htmlFor="category">
                                Admission ID
                              </label>
                              <input
                                type="text"
                                className="form-control form-control-sm w-100 w-100"
                                id="exampleFormControlInput2"
                              />
                            </div>
                            <div className="col-xl-3 col-sm-6 mt-4">
                              <button
                                type="submit"
                                className="btn btn-primary btn-primary-new btn-sm-new green-btn"
                              >
                                Search
                              </button>
                              &nbsp;&nbsp;
                              <button
                                type="submit"
                                className="btn btn-sm-new btn-danger btn-danger-new"
                              >
                                Reset All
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
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0">
                        <thead className="table-light">
                          <tr className="bg-green text-center">
                            <th>Office Staff Name</th>
                            <th>Patient Name</th>
                            <th>Company Name</th>
                            <th>Patient ID</th>
                            <th>Admission ID</th>
                            <th>MLTC Name</th>
                            <th>MLTC Fax</th>
                            <th>Date of Incident</th>
                            <th>Created At</th>
                            <th>Status</th>
                            <th className="text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="text-center">
                            <td>John Smith</td>
                            <td>Emily Johnson</td>
                            <td>ABC Healthcare LLC</td>
                            <td>123456789</td>
                            <td>ABC-987654321</td>
                            <td>HealthTrust</td>
                            <td>555-123-4567</td>
                            <td>01/01/2025</td>
                            <td>01/02/2025 10:45:23</td>
                            <td>
                              <span className="badge bg-dark">New</span>
                            </td>
                            <td className="w-160">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm  me-1"
                                data-tooltip="Email"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-mail-line label-icon align-middle text-white" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-success btn-success-new  btn-sm  me-1"
                                data-tooltip="View"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-eye-line text-white label-icon align-middle" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new  btn-sm  me-1 "
                                data-bs-toggle="modal"
                                data-bs-target="#createFolderModal"
                              >
                                {" "}
                                <Link data-tooltip="Status">
                                  <i
                                    className="ri-refresh-line 
                                            label-icon align-middle"
                                  />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm"
                                data-tooltip="Download"
                              >
                                <i className="ri-download-line  label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr className="text-center">
                            <td>Jane Doe</td>
                            <td>Michael Brown</td>
                            <td>XYZ Medical Corp</td>
                            <td>987654321</td>
                            <td>XYZ-123456789</td>
                            <td>CareFirst</td>
                            <td>555-987-6543</td>
                            <td>02/15/2025</td>
                            <td>02/16/2025 14:32:10</td>
                            <td>
                              <span className="badge bg-dark">New</span>
                            </td>
                            <td className="w-160">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm  me-1"
                                data-tooltip="Email"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-mail-line label-icon align-middle text-white" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-success btn-success-new  btn-sm  me-1"
                                data-tooltip="View"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-eye-line text-white label-icon align-middle" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new  btn-sm  me-1"
                                data-bs-toggle="modal"
                                data-bs-target="#createFolderModal"
                              >
                                {" "}
                                <Link data-tooltip="Status">
                                  <i
                                    className="ri-refresh-line 
                                            label-icon align-middle"
                                  />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm"
                                data-tooltip="Download"
                              >
                                <i className="ri-download-line  label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr className="text-center">
                            <td>Mark Lee</td>
                            <td>Sarah White</td>
                            <td>WellCare Services</td>
                            <td>456789123</td>
                            <td>WCS-987123654</td>
                            <td>HealthPlus</td>
                            <td>555-321-7890</td>
                            <td>03/05/2025</td>
                            <td>03/06/2025 08:23:55</td>
                            <td>
                              <span className="badge bg-success">
                                Completed and Faxed
                              </span>
                            </td>
                            <td className="w-160">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm  me-1"
                                data-tooltip="Email"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-mail-line label-icon align-middle text-white" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-success btn-success-new  btn-sm  me-1"
                                data-tooltip="View"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-eye-line text-white label-icon align-middle" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new  btn-sm  me-1"
                                data-bs-toggle="modal"
                                data-bs-target="#createFolderModal"
                              >
                                {" "}
                                <Link data-tooltip="Status">
                                  <i
                                    className="ri-refresh-line 
                                            label-icon align-middle"
                                  />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm"
                                data-tooltip="Download"
                              >
                                <i className="ri-download-line  label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr className="text-center">
                            <td>Amy Lopez</td>
                            <td>David Clark</td>
                            <td>Healthcare Solutions</td>
                            <td>321987654</td>
                            <td>HCS-654321987</td>
                            <td>MedicareMax</td>
                            <td>555-654-3210</td>
                            <td>04/10/2025</td>
                            <td>04/11/2025 12:14:37</td>
                            <td>
                              <span className="badge bg-success">
                                Completed and Faxed
                              </span>
                            </td>
                            <td className="w-160">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm  me-1 "
                                data-tooltip="Email"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-mail-line label-icon align-middle text-white" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-success btn-success-new  btn-sm  me-1"
                                data-tooltip="View"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-eye-line text-white label-icon align-middle" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new  btn-sm  me-1"
                                data-bs-toggle="modal"
                                data-bs-target="#createFolderModal"
                              >
                                {" "}
                                <Link data-tooltip="Status">
                                  <i
                                    className="ri-refresh-line 
                                            label-icon align-middle"
                                  />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm"
                                data-tooltip="Download"
                              >
                                <i className="ri-download-line  label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr className="text-center">
                            <td>John Smith</td>
                            <td>Emily Johnson</td>
                            <td>ABC Healthcare LLC</td>
                            <td>123456789</td>
                            <td>ABC-987654321</td>
                            <td>HealthTrust</td>
                            <td>555-123-4567</td>
                            <td>01/01/2025</td>
                            <td>01/02/2025 10:45:23</td>
                            <td>
                              <span className="badge bg-dark">New</span>
                            </td>
                            <td className="w-160">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm  me-1"
                                data-tooltip="Email"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-mail-line label-icon align-middle text-white" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-success btn-success-new  btn-sm  me-1"
                                data-tooltip="View"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-eye-line text-white label-icon align-middle" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new  btn-sm  me-1"
                                data-bs-toggle="modal"
                                data-bs-target="#createFolderModal"
                              >
                                {" "}
                                <Link data-tooltip="Status">
                                  <i
                                    className="ri-refresh-line 
                                           label-icon align-middle"
                                  />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm"
                                data-tooltip="Download"
                              >
                                <i className="ri-download-line  label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr className="text-center">
                            <td>Jane Doe</td>
                            <td>Michael Brown</td>
                            <td>XYZ Medical Corp</td>
                            <td>987654321</td>
                            <td>XYZ-123456789</td>
                            <td>CareFirst</td>
                            <td>555-987-6543</td>
                            <td>02/15/2025</td>
                            <td>02/16/2025 14:32:10</td>
                            <td>
                              <span className="badge bg-dark">New</span>
                            </td>
                            <td className="w-160">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm  me-1"
                                data-tooltip="Email"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-mail-line label-icon align-middle text-white" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-success btn-success-new  btn-sm  me-1"
                                data-tooltip="View"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-eye-line text-white label-icon align-middle" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new  btn-sm  me-1"
                                data-bs-toggle="modal"
                                data-bs-target="#createFolderModal"
                              >
                                {" "}
                                <Link data-tooltip="Status">
                                  <i
                                    className="ri-refresh-line 
                                           label-icon align-middle"
                                  />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm"
                                data-tooltip="Download"
                              >
                                <i className="ri-download-line  label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr className="text-center">
                            <td>Mark Lee</td>
                            <td>Sarah White</td>
                            <td>WellCare Services</td>
                            <td>456789123</td>
                            <td>WCS-987123654</td>
                            <td>HealthPlus</td>
                            <td>555-321-7890</td>
                            <td>03/05/2025</td>
                            <td>03/06/2025 08:23:55</td>
                            <td>
                              <span className="badge bg-success">
                                Completed and Faxed
                              </span>
                            </td>
                            <td className="w-160">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm  me-1 "
                                data-tooltip="Email"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-mail-line label-icon align-middle text-white" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-success btn-success-new  btn-sm  me-1"
                                data-tooltip="View"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-eye-line text-white label-icon align-middle" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new  btn-sm  me-1"
                                data-bs-toggle="modal"
                                data-bs-target="#createFolderModal"
                              >
                                {" "}
                                <Link data-tooltip="Status">
                                  <i
                                    className="ri-refresh-line 
                                           label-icon align-middle"
                                  />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm"
                                data-tooltip="Download"
                              >
                                <i className="ri-download-line  label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr className="text-center">
                            <td>Amy Lopez</td>
                            <td>David Clark</td>
                            <td>Healthcare Solutions</td>
                            <td>321987654</td>
                            <td>HCS-654321987</td>
                            <td>MedicareMax</td>
                            <td>555-654-3210</td>
                            <td>04/10/2025</td>
                            <td>04/11/2025 12:14:37</td>
                            <td>
                              <span className="badge bg-success">
                                Completed and Faxed
                              </span>
                            </td>
                            <td className="w-160">
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new btn-sm me-1 "
                                data-tooltip="Email"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-mail-line label-icon align-middle text-white" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-success btn-success-new  btn-sm  me-1 "
                                data-tooltip="View"
                              >
                                {" "}
                                <Link to="#;">
                                  <i className="ri-eye-line text-white label-icon align-middle" />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-warning btn-warning-new  btn-sm  me-1"
                                data-bs-toggle="modal"
                                data-bs-target="#createFolderModal"
                              >
                                {" "}
                                <Link data-tooltip="Status">
                                  <i
                                    className="ri-refresh-line 
                                            label-icon align-middle"
                                  />
                                </Link>
                              </button>
                              <button
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm"
                                data-tooltip="Download"
                              >
                                <i className="ri-download-line  label-icon align-middle" />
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
            <div className="align-items-center pt-2 mb-4 justify-content-between row text-center text-sm-start">
              <div className="col-sm">
                <div className="text-muted">
                  Showing <span className="fw-semibold">5</span> of{" "}
                  <span className="fw-semibold">25</span>
                  Results
                </div>
              </div>
              <div className="col-sm-auto  mt-3 mt-sm-0">
                <ul className="pagination pagination-separated pagination-sm mb-0 justify-content-center">
                  <li className="page-item disabled">
                    <Link to="#" className="page-link">
                      ←
                    </Link>
                  </li>
                  <li className="page-item">
                    <Link to="#" className="page-link">
                      1
                    </Link>
                  </li>
                  <li className="page-item active">
                    <Link to="#" className="page-link">
                      2
                    </Link>
                  </li>
                  <li className="page-item">
                    <Link to="#" className="page-link">
                      3
                    </Link>
                  </li>
                  <li className="page-item">
                    <Link to="#" className="page-link">
                      →
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
