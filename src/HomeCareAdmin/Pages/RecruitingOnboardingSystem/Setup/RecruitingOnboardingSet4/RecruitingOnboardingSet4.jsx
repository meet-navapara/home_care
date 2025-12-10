import React from "react";
import NavTop from "../../NavTop/NavTop";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
// import Pagination from "../../../../Pagination/Pagination";

export default function RecruitingOnboardingSet4() {
  return (
    <>
      <UseTitle formattedTitle="Setup 4 | Recruiting Onboarding System" />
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
                      Document Type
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
                      tabIndex={-1}
                    >
                      {" "}
                      Status/ Stages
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
                    <div className="table-responsive mt-3">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">ID</th>
                            <th scope="col">Document Type</th>
                            <th scope="col">Short Name</th>
                            <th scope="col">Hide for Users</th>
                            <th scope="col">Sort ID</th>
                            <th className="w-90" scope="col">
                              &nbsp;
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>4551</td>
                            <td>Valid Picture ID Front</td>
                            <td>ID F</td>
                            <td />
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
                            <td>Valid Picture ID Back</td>
                            <td>ID B</td>
                            <td />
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
                            <td>Reference Letter 1</td>
                            <td>Ref</td>
                            <td />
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
                            <td>Certificate</td>
                            <td>Cer</td>
                            <td />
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
                            <td>Physical Form</td>
                            <td>For</td>
                            <td />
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
                    <div className="table-responsive mt-3">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th scope="col">Status ID</th>
                            <th scope="col">Status</th>
                            <th scope="col">Status Value</th>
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
                            <td>Status 1</td>
                            <td>Recruiter</td>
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
                            <td>Status 2</td>
                            <td>Recruiter</td>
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
                            <td>Status 3</td>
                            <td>Onboarder</td>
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
                            <td>Status 4</td>
                            <td>Recruiter</td>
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
                            <td>Status 4</td>
                            <td>Onboarder</td>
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
                </div>
              </div>
            </div>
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

      {/*add document type modal*/}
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
                Add Document Type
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
                        Document Type
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                      />
                    </div>
                  </div>
                  <div className="col-lg-6 mb-2">
                    <div>
                      <label
                        htmlFor="foldername-input"
                        className="form-label mb-0"
                      >
                        Short Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue
                      />
                    </div>
                  </div>
                  <div className="col-lg-12">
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
    </>
  );
}
