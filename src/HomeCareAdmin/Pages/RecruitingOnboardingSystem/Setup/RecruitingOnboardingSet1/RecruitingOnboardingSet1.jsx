import React from "react";
import NavTop from "../../NavTop/NavTop";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
// import Pagination from "../../../../Pagination/Pagination";

export default function RecruitingOnboardingSet1() {
  return (
    <>
      <UseTitle formattedTitle="Setup 1 | Recruiting Onboarding System" />
      <div className="main-content">
        <div className="page-content pb-[35px] ">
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
                      Locations{" "}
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
                      Job Source{" "}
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
                      Recruiters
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
                      Onboarder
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
                      HHA School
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
                        data-bs-target="#newrecModal"
                      >
                        Add New Office Location
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th>S. No.</th>
                            <th>Location</th>
                            <th>Office Name</th>
                            <th>Phone</th>
                            <th>Zip</th>
                            <th>Notes</th>
                            <th className="w-90" />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>1</td>
                            <td>Brooklyn</td>
                            <td>abc</td>
                            <td>9652142447</td>
                            <td>121</td>
                            <td>This is my location</td>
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
                            <td>2</td>
                            <td>NY</td>
                            <td>xyz</td>
                            <td>925414535</td>
                            <td>321</td>
                            <td />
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
                            <td>3</td>
                            <td>Manhattan</td>
                            <td>asd</td>
                            <td>96411455</td>
                            <td>544</td>
                            <td />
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
                            <td>4</td>
                            <td>New Jearsy</td>
                            <td>sff</td>
                            <td>652145244</td>
                            <td>789</td>
                            <td />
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
                            <td>5</td>
                            <td>Queens</td>
                            <td>asd</td>
                            <td>96411455</td>
                            <td>544</td>
                            <td />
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
                        Add New Job Source
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Job Source</th>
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
                            <td>Job Source 1</td>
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
                            <td>Job Source 2</td>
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
                            <td>Job Source 3</td>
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
                            <td>Job Source 4</td>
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
                            <td>Job Source 1</td>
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
                        Add New Office Location
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Recruiter</th>
                            <th scope="col">Email</th>
                            <th scope="col">Field Recruiter</th>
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
                            <td>Dabbie</td>
                            <td>d@gmail.com</td>
                            <td>0</td>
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
                            <td>Jhon</td>
                            <td>jh@gmail.com</td>
                            <td>0</td>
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
                            <td>Davis James</td>
                            <td>davis@gmail.com</td>
                            <td>1</td>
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
                            <td>James</td>
                            <td>james@gmail.com</td>
                            <td>1</td>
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
                            <td>Roger</td>
                            <td>roger@gmail.com</td>
                            <td>0</td>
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
                        Add New Office Location
                      </button>
                    </div>
                    <div className="table-responsive mt-3">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Onboarder</th>
                            <th scope="col">Email</th>
                            <th scope="col">Phone</th>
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
                            <td>Dabbie</td>
                            <td>d@gmail.com</td>
                            <td>9624241447</td>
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
                            <td>Jhon</td>
                            <td>jh@gmail.com</td>
                            <td>9321454747</td>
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
                            <td>Davis James</td>
                            <td>davis@gmail.com</td>
                            <td>6541236654</td>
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
                            <td>James</td>
                            <td>james@gmail.com</td>
                            <td>9632154244</td>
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
                            <td>Roger</td>
                            <td>roger@gmail.com</td>
                            <td>6251425251</td>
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
                        data-bs-target="#newrecModal5"
                      >
                        Add New Office Location
                      </button>
                    </div>
                    <div className="table-responsive mt-3">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">HHA School</th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>HHA School 1</td>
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
                            <td>HHA School 2</td>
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
                            <td>HHA School 3</td>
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
                            <td>HHA School 3</td>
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
                            <td>HHA School</td>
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

      {/*modal start*/}
      <div
        className="modal fade zoomIn"
        id="newrecModal"
        tabIndex={-1}
        aria-labelledby="newrecModal"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3  red-btn2">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add Office Location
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
                        Location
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
                        Office Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Address
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div />
                  <div className="col-lg-5 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        City
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-5 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        State
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-2 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Zip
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
                        Phone
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="observed"
                      />
                    </div>
                  </div>
                  <div className="col-lg-12 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Notes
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
      {/*second modal start*/}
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
                Add Job Source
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
                      <label htmlFor="foldername-input" className="form-label">
                        Job Source
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="visible"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div>
                      <label htmlFor="foldername-input" className="form-label">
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
      {/*-Recruiters modal start*/}
      <div
        className="modal hidden fade zoomIn"
        id="newrecModal3"
        tabIndex={-1}
        aria-labelledby="newrecModal3"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3  red-btn2">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add Recruiter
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
                  <div className="col-lg-6 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Recruiter
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="visible"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Email
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-autofill-field-type="newEmailUsername"
                        data-np-uid="79ee6b4b-f7ce-45b3-9827-3c70c5549074"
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
                        data-np-intersection-state="visible"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Field Recruiter
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                        data-np-intersection-state="visible"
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
      {/*-onboard modal start*/}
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
                Add Onboarder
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
                        Onboarder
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
                        Email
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
                  <div className="col-lg-6 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Phone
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
      {/*-hha school modal start*/}
      <div
        className="modal fade zoomIn"
        id="newrecModal5"
        tabIndex={-1}
        aria-labelledby="newrecModal5"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0">
            <div className="modal-header p-3  red-btn2">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add HHA School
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
                        HHA School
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
                        Email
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
