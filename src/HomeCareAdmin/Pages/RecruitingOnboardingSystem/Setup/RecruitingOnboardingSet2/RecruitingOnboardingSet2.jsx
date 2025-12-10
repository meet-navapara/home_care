import React from "react";
import NavTop from "../../NavTop/NavTop";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
// import Pagination from "../../../../Pagination/Pagination";

export default function RecruitingOnboardingSet2() {
  return (
    <>
      <UseTitle formattedTitle="Setup 2 | Recruiting Onboarding System" />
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
                      HHA Office{" "}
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
                      Discipline{" "}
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
                      Work Area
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
                      Language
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
                      Text Language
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
                        Add New HHA Office
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">HHA Office</th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>HHA Office 1</td>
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
                            <td>HHA Office 2</td>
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
                            <td>HHA Office 3</td>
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
                            <td>HHA Office 3</td>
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
                            <td>HHA Office</td>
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
                        Add New Discipline
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Discipline</th>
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
                            <td>Discipline 1</td>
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
                            <td>Discipline 2</td>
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
                            <td>Discipline 3</td>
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
                            <td>Discipline 4</td>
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
                            <td>Discipline 1</td>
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
                        Add New Work Area
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Work Area</th>
                            <th width="10%" scope="col">
                              Sort ID
                            </th>
                            <th width="15%" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>Work Area 1</td>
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
                            <td>Work Area 2</td>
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
                            <td>Work Area 3</td>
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
                            <td>Work Area 4</td>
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
                            <td>Work Area 5</td>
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
                        Add New Language
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Language</th>
                            <th scope="col">HHA Value</th>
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
                            <td>English</td>
                            <td>15</td>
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
                            <td>Spanish</td>
                            <td>10</td>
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
                            <td>Italian</td>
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
                            <td>25442</td>
                            <td>English</td>
                            <td>25</td>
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
                            <td>Arabic</td>
                            <td>30</td>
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
                        Add New Text Language
                      </button>
                    </div>
                    <div className="table-responsive mt-2">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Text Language</th>
                            <th scope="col">Sort ID</th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>English</td>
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
                            <td>Spanish</td>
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
                            <td>Arabic</td>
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
                            <td>English</td>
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
                            <td>Italian</td>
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

      {/*hha office modal*/}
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
                Add HHA Office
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
                        HHA Office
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
                        data-np-uid="67bdbd2e-563d-43a6-9e14-47925b6fb644"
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
      {/*new job sourch*/}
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
                Add Discipline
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
                        Discipline
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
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
      {/*new work area*/}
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
                Add Work Area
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
                        Work Area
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
      {/*new language*/}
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
                Add Language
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
                        Language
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
                        HHA Value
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
      {/*new text language*/}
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
                Add Text Language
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
