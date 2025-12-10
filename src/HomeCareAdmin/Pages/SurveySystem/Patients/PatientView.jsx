import React from "react";
import TopNavBar from "../TopNavBar";
import { Link } from "react-router-dom";
import Footer from "../../../Footer";

const PatientView = () => {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-2">
              <div className="col-12 text-end">
                <Link
                  className="ft-13 btn btn-danger btn-danger-new btn-padding"
                  
                  data-tooltip="View"
                  to="/admin/survey-system/patients"
                >
                  {" "}
                  Back to Patients
                </Link>
              </div>
            </div>
            <div className="mt-1">
              <div className="card patients-card-view">
                <div className="card-body px-2 py-2">
                  <div
                    className="accordion accordion-danger-solid"
                    id="accordion-two"
                  >
                    <div className="accordion-item ">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button p-2"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#bordered_collapseOne"
                        >
                          <h5 className="mb-0 text-white">Robert Andrew</h5>
                        </button>
                      </h2>
                      <div
                        id="bordered_collapseOne"
                        className="accordion-collapse collapse show visible"
                        data-bs-parent="#accordion-two"
                      >
                        <div className="accordion-body ps-2 pt-2">
                          <div className="row">
                            <div className="col-3">
                              <div className="card team-box shadow-lg border mb-0 mt-1">
                                <div className="card-body px-3 pb-3">
                                  <div className="d-flex align-items-center">
                                    <div className="flex-shrink-0 patient-view-content">
                                      <img
                                        width="75px"
                                        src="/src/assets/images/cargiver-chat.png"
                                        alt="true"
                                        className="member-img img-fluid d-block rounded-circle"
                                      />
                                    </div>
                                    <div className="flex-grow-1 ms-3">
                                      <h4 className="fs-18 mb-0 text-theme-red fw-semibold">
                                        Robert Andrew
                                      </h4>
                                    </div>
                                  </div>
                                  <div className="row mt-3">
                                    <div className="col-5 text-start border-end">
                                      <h5 className="mb-1 projects-num">DOB</h5>
                                      <p className="text-muted mb-0">
                                        11/14/1998
                                      </p>
                                    </div>
                                    <div className="col-7 text-start ps-4">
                                      <h5 className="mb-1 tasks-num">Gender</h5>
                                      <p className="text-muted mb-0">Male</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col">
                              <ul className="ps-0 mb-0">
                                <li className="row py-2">
                                  <label className="form-label mb-0 custom-label col-4 text-dark">
                                    ID :
                                  </label>
                                  <p className="mb-0 col-8"> 285963147</p>
                                </li>
                                <li className="row bg-light py-2">
                                  <label className="form-label mb-0 custom-label col-4 text-dark">
                                    Contact:
                                  </label>
                                  <p className="mb-0 col-8">
                                    {" "}
                                    Home Care Tool Box
                                  </p>
                                </li>
                                <li className="row py-2">
                                  <label className="form-label mb-0 custom-label col-4 text-dark">
                                    Phone:
                                  </label>
                                  <p className="mb-0 col-8"> 123-456-8965</p>
                                </li>
                                <li className="row bg-light py-2">
                                  <label className="form-label mb-0 custom-label col-4 text-dark">
                                    Coordinator:
                                  </label>
                                  <p className="mb-0 col-8"> Joseph Daniel</p>
                                </li>
                                <li className="row py-2">
                                  <label className="form-label mb-0 custom-label col-4 text-dark">
                                    Language:
                                  </label>
                                  <p className="mb-0 col-8"> Spanish</p>
                                </li>
                              </ul>
                            </div>
                            <div className="col-5">
                              <ul className="ps-0 mb-0 ps-2">
                                <li className="row py-2">
                                  <label className="form-label mb-0 custom-label col-5 text-dark">
                                    Emergency Contact Name:
                                  </label>
                                  <p className="mb-0 col-7"> Robert</p>
                                </li>
                                <li className="row py-2 bg-light">
                                  <label className="form-label mb-0 custom-label col-5 text-dark">
                                    Type:
                                  </label>
                                  <p className="mb-0 col-7"> PCS, HHA</p>
                                </li>
                                <li className="row py-2">
                                  <label className="form-label mb-0 custom-label col-5 text-dark">
                                    Address:
                                  </label>
                                  <p className="mb-0 col-7">
                                    777 Brockton Avenue, Abington MA 2351
                                  </p>
                                </li>
                                <li className="row bg-light py-2">
                                  <label className="form-label mb-0 custom-label col-5 text-dark">
                                    Emergency Contact Phone Number:
                                  </label>
                                  <p className="mb-0 col-7"> 347-563-1111</p>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/*second tab start*/}
                    <div className="accordion-item">
                      <h2 className="accordion-header">
                        <button
                          className="accordion-button p-2"
                          type="button"
                          data-bs-toggle="collapse"
                          data-bs-target="#bordered_collapseTwo"
                        >
                          <h5 className="mb-0 text-white">Survey Reporet</h5>
                        </button>
                      </h2>
                      <div
                        id="bordered_collapseTwo"
                        className="accordion-collapse "
                        data-bs-parent="#accordion-two"
                      >
                        <div className="accordion-body bg-white p-2">
                          <div className="table-responsive">
                            <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                              <thead className="table-light">
                                <tr className="bg-green">
                                  <th>Survey</th>
                                  <th>Completed Date</th>
                                  <th>Completed By</th>
                                  <th className="w-120 text-center width-action-block">
                                    {" "}
                                    Action
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>Survey 1</td>
                                  <td>11/10/2024</td>
                                  <td>Charles Thomas Jones</td>
                                  <td className="sm-btn text-end pe-2">
                                    <a
                                      className="btn btn-info btn-info-new  btn-sm me-1"
                                      href="#;"
                                      
                                      data-tooltip="View"
                                    >
                                      <i className="ri-eye-line align-middle" />
                                    </a>
                                    <a
                                      className="btn btn-success  btn-success-new btn-sm me-1"
                                      href="#;"
                                      
                                      data-tooltip="Download"
                                    >
                                      <i className="ri-file-download-line" />
                                    </a>
                                    <button
                                      type="button"
                                      className="btn btn-danger btn-danger-new btn-sm"
                                      
                                      data-tooltip="Email"
                                    >
                                      <i className="ri-mail-line label-icon align-middle" />
                                    </button>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Survey 1</td>
                                  <td>11/10/2024</td>
                                  <td>Charles Thomas Jones</td>
                                  <td className="sm-btn text-end pe-2">
                                    <a
                                      className="btn btn-info btn-info-new  btn-sm me-1"
                                      href="#;"
                                      
                                      data-tooltip="View"
                                    >
                                      <i className="ri-eye-line align-middle" />
                                    </a>
                                    <a
                                      className="btn btn-success  btn-success-new btn-sm me-1"
                                      href="#;"
                                      
                                      data-tooltip="Download"
                                    >
                                      <i className="ri-file-download-line" />
                                    </a>
                                    <button
                                      type="button"
                                      className="btn btn-danger btn-danger-new btn-sm"
                                      
                                      data-tooltip="Email"
                                    >
                                      <i className="ri-mail-line label-icon align-middle" />
                                    </button>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Survey 1</td>
                                  <td>11/10/2024</td>
                                  <td>Charles Thomas Jones</td>
                                  <td className="sm-btn text-end pe-2">
                                    <a
                                      className="btn btn-info btn-info-new  btn-sm me-1"
                                      href="#;"
                                      
                                      data-tooltip="View"
                                    >
                                      <i className="ri-eye-line align-middle" />
                                    </a>
                                    <a
                                      className="btn btn-success  btn-success-new btn-sm me-1"
                                      href="#;"
                                      
                                      data-tooltip="Download"
                                    >
                                      <i className="ri-file-download-line" />
                                    </a>
                                    <button
                                      type="button"
                                      className="btn btn-danger btn-danger-new btn-sm"
                                      
                                      data-tooltip="Email"
                                    >
                                      <i className="ri-mail-line label-icon align-middle" />
                                    </button>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Survey 1</td>
                                  <td>11/10/2024</td>
                                  <td>Charles Thomas Jones</td>
                                  <td className="sm-btn text-end pe-2">
                                    <a
                                      className="btn btn-info btn-info-new  btn-sm me-1"
                                      href="#;"
                                      
                                      data-tooltip="View"
                                    >
                                      <i className="ri-eye-line align-middle" />
                                    </a>
                                    <a
                                      className="btn btn-success  btn-success-new btn-sm me-1"
                                      href="#;"
                                      
                                      data-tooltip="Download"
                                    >
                                      <i className="ri-file-download-line" />
                                    </a>
                                    <button
                                      type="button"
                                      className="btn btn-danger btn-danger-new btn-sm"
                                      
                                      data-tooltip="Email"
                                    >
                                      <i className="ri-mail-line label-icon align-middle" />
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
                </div>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

export default PatientView;
