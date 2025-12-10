import React from "react";
import NavTop from "../../NavTop/NavTop";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
// import Pagination from "../../../../Pagination/Pagination";

export default function RecruitingOnboardingSet3() {
  return (
    <>
      <UseTitle formattedTitle="Setup 3 | Recruiting Onboarding System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          {/*main contanet start*/}
          <div className="container-fluid">
            <div className="card mt-2">
              <div className="card-body">
                <ul
                  className="nav nav-tabs add-agency-tab nav-justified"
                  id="myTab"
                  role="tablist"
                >
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link active"
                      id="home-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#home-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="home-tab-pane"
                      aria-selected="true"
                    >
                      {" "}
                      Applicant Type
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="profile-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#profile-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="profile-tab-pane"
                      aria-selected="false"
                    >
                      {" "}
                      Email Template{" "}
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="contact-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#contact-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="contact-tab-pane"
                      aria-selected="false"
                    >
                      {" "}
                      Text Template
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="onboard-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#onboard-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="onboard-tab-pane"
                      aria-selected="false"
                    >
                      {" "}
                      Call Template
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="hha-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#hha-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="hha-tab-pane"
                      aria-selected="false"
                    >
                      {" "}
                      Candidate Type
                    </button>
                  </li>
                </ul>
                <div className="tab-content" id="myTabContent">
                  <div
                    className="tab-pane fade show active"
                    id="home-tab-pane"
                    role="tabpanel"
                    aria-labelledby="home-tab"
                    tabIndex={0}
                  >
                    <div className="text-end mt-2">
                      <button
                        className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"
                        data-bs-toggle="modal"
                        data-bs-target="#newrecModal5"
                      >
                        Add New Applicant Type
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Applicant Type</th>
                            <th scope="col">Sort ID</th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>Applicant Type 1</td>
                            <td>10</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4551</td>
                            <td>Applicant Type 2</td>
                            <td>20</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>2544</td>
                            <td>Applicant Type 3</td>
                            <td>1</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>25442</td>
                            <td>Applicant Type 3</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>8512</td>
                            <td>Applicant Type 4</td>
                            <td>20</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                        </tbody>
                        {/* end tbody */}
                      </table>
                      {/* end table */}
                    </div>
                    {/* <Pagination /> */}
                  </div>
                  {/*second tab start*/}
                  <div
                    className="tab-pane fade"
                    id="profile-tab-pane"
                    role="tabpanel"
                    aria-labelledby="profile-tab"
                    tabIndex={0}
                  >
                    <div className="text-end mt-2">
                      <button
                        className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"
                        data-bs-toggle="modal"
                        data-bs-target="#newrecModal2"
                      >
                        Add New Email Template
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Email Template</th>
                            <th scope="col">Subject</th>
                            <th width="20%" scope="col">
                              Message
                            </th>
                            <th scope="col">Sort ID</th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>Template 1</td>
                            <td>Document Approved</td>
                            <td>Document Approved by HR</td>
                            <td>1</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>25147</td>
                            <td>Template 2</td>
                            <td>Document Rejected</td>
                            <td>Document Rejected by HR</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>1455</td>
                            <td>Template 3</td>
                            <td>Document Approved</td>
                            <td>Document Approved by HR</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>14577</td>
                            <td>Template 5</td>
                            <td>Document Approved</td>
                            <td>Document Approved by HR</td>
                            <td>1</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4551</td>
                            <td>Template 6</td>
                            <td>Document Rejected</td>
                            <td>Document Rejected by HR</td>
                            <td>1</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                        </tbody>
                        {/* end tbody */}
                      </table>
                      {/* end table */}
                    </div>
                    {/* <Pagination /> */}
                  </div>
                  {/*third tab start*/}
                  <div
                    className="tab-pane fade"
                    id="contact-tab-pane"
                    role="tabpanel"
                    aria-labelledby="contact-tab"
                    tabIndex={0}
                  >
                    <div className="text-end mt-2">
                      <button
                        className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"
                        data-bs-toggle="modal"
                        data-bs-target="#newrecModal3"
                      >
                        Add New Text Template
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Text Template</th>
                            <th scope="col">Text Language</th>
                            <th scope="col">Text Message</th>
                            <th width="10%" scope="col">
                              Sort ID
                            </th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>Text Template 1</td>
                            <td>English</td>
                            <td>
                              I want to express my gratitude for the exceptional
                              care my loved one received. The staff was
                              attentive, compassionate, and made a real
                              difference in their daily life.
                            </td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4551</td>
                            <td>Text Template 2</td>
                            <td>Spanish</td>
                            <td>Thank you for applying here</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>2544</td>
                            <td>Text Template 3</td>
                            <td>English</td>
                            <td>
                              I want to express my gratitude for the exceptional
                              care my loved one received. The staff was
                              attentive, compassionate, and made a real
                              difference in their daily life.
                            </td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>25442</td>
                            <td>Text Template 1</td>
                            <td>Italian</td>
                            <td>Fill the form properly</td>
                            <td>1</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>8512</td>
                            <td>Text Template 5</td>
                            <td>Spanish</td>
                            <td>
                              I want to express my gratitude for the exceptional
                              care my loved one received. The staff was
                              attentive, compassionate, and made a real
                              difference in their daily life.
                            </td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                        </tbody>
                        {/* end tbody */}
                      </table>
                      {/* end table */}
                    </div>
                    {/* <Pagination /> */}
                  </div>
                  {/*fourth tab start*/}
                  <div
                    className="tab-pane fade"
                    id="onboard-tab-pane"
                    role="tabpanel"
                    aria-labelledby="onboard-tab"
                    tabIndex={0}
                  >
                    <div className="text-end mt-2">
                      <button
                        className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"
                        data-bs-toggle="modal"
                        data-bs-target="#newrecModal4"
                      >
                        Add Call Template
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Call Template</th>
                            <th scope="col">Message</th>
                            <th width="10%" scope="col">
                              Sort ID
                            </th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>Call Template 1</td>
                            <td>Document Verified</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4551</td>
                            <td>Call Template 2</td>
                            <td>Document Verification Pending</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>2544</td>
                            <td>Call Template 3</td>
                            <td>Document Verified</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>25442</td>
                            <td>Call Template 3</td>
                            <td>Document Incomplete</td>
                            <td>1</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>8512</td>
                            <td>Call Template 4</td>
                            <td>Document Verified</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                        </tbody>
                        {/* end tbody */}
                      </table>
                      {/* end table */}
                    </div>
                    {/* <Pagination /> */}
                  </div>
                  {/*fifth tab start*/}
                  <div
                    className="tab-pane fade"
                    id="hha-tab-pane"
                    role="tabpanel"
                    aria-labelledby="hha-tab"
                    tabIndex={0}
                  >
                    <div className="text-end mt-2">
                      <button
                        className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"
                        data-bs-toggle="modal"
                        data-bs-target="#newrecModal6"
                      >
                        Add New Candidate Type
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Candidate Type</th>
                            <th scope="col">Sort ID</th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>Candidate Type 1</td>
                            <td>12</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4551</td>
                            <td>Candidate Type 2</td>
                            <td>10</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>2544</td>
                            <td>Candidate Type 3</td>
                            <td>0</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>25442</td>
                            <td>Candidate Type 4</td>
                            <td>20</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>8512</td>
                            <td>Candidate Type 5</td>
                            <td>15</td>
                            <td className="sm-btn text-end">
                              <a
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                href="#;"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line label-icon align-middle" />
                              </a>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                        </tbody>
                        {/* end tbody */}
                      </table>
                      {/* end table */}
                    </div>
                    {/* <Pagination /> */}
                  </div>
                </div>
              </div>
            </div>
            {/* container-fluid */}
          </div>
        </div>
        {/* End Page-content */}
      </div>

      {/*application type*/}
      <div
        className="modal fade zoomIn hidden"
        id="newrecModal5"
        tabIndex={-1}
        aria-labelledby="newrecModal5"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3  red-btn2">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add Applicant Type
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <form
                autoComplete="off"
                className="needs-validation createfolder-form"
                id="createfolder-form"
                noValidate
                data-np-intersection-state="visible"
              >
                <div className="row">
                  <div className="col-lg-6">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Applicant Type
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                      />
                    </div>
                  </div>
                  <div className="col-lg-6 ">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Sort ID
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer bg-light pt-2 pb-2">
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  id="addNewFolder"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*email template*/}
      <div
        className="modal fade zoomIn hidden"
        id="newrecModal2"
        tabIndex={-1}
        aria-labelledby="newrecModal2"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3  red-btn2">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add Email Template
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <form
                autoComplete="off"
                className="needs-validation createfolder-form"
                id="createfolder-form"
                noValidate
                data-np-intersection-state="visible"
              >
                <div className="row">
                  <div className="col-lg-4 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Email Template
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-autofill-field-type="email"
                        data-np-uid="f3ea7c44-8d49-4326-9e4c-7b7de091b3ba"
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Subject
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="visible"
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Sort ID
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="visible"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Message
                      </label>
                      <textarea
                        rows={4}
                        cols={5}
                        className="form-control"
                        data-np-intersection-state="visible"
                        defaultValue={""}
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer bg-light pt-2 pb-2">
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  id="addNewFolder"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*text template*/}
      <div
        className="modal fade zoomIn"
        id="newrecModal3"
        tabIndex={-1}
        aria-labelledby="newrecModal3"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3  red-btn2">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add Text Template
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <form
                autoComplete="off"
                className="needs-validation createfolder-form"
                id="createfolder-form"
                noValidate
              >
                <div className="row">
                  <div className="col-lg-4 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Text Template
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Text Language
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-4 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Sort ID
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Message
                      </label>
                      <textarea
                        rows={4}
                        cols={5}
                        className="form-control"
                        data-np-intersection-state="observed"
                        defaultValue={""}
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer bg-light pt-2 pb-2">
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  id="addNewFolder"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*call temaplte*/}
      <div
        className="modal fade zoomIn"
        id="newrecModal4"
        tabIndex={-1}
        aria-labelledby="newrecModal4"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3  red-btn2">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add Call Template
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <form
                autoComplete="off"
                className="needs-validation createfolder-form"
                id="createfolder-form"
                noValidate
              >
                <div className="row">
                  <div className="col-lg-6 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Call Template
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Sort ID
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Message
                      </label>
                      <textarea
                        rows={4}
                        cols={5}
                        className="form-control"
                        data-np-intersection-state="observed"
                        defaultValue={""}
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer bg-light pt-2 pb-2">
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  id="addNewFolder"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/*candid type*/}
      <div
        className="modal fade zoomIn"
        id="newrecModal6"
        tabIndex={-1}
        aria-labelledby="newrecModal6"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3  red-btn2">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add Candidate Type
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="modal-body">
              <form
                autoComplete="off"
                className="needs-validation createfolder-form"
                id="createfolder-form"
                noValidate
              >
                <div className="row">
                  <div className="col-lg-6">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Candidate Type
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Sort ID
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer bg-light pt-2 pb-2">
              <div className="hstack gap-2 justify-content-end">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-padding"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-primary-new btn-padding"
                  id="addNewFolder"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
