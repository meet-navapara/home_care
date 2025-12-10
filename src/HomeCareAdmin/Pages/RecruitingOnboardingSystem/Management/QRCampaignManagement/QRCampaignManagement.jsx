import React from "react";
import NavTop from "../../NavTop/NavTop";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
// import Pagination from "../../../../Pagination/Pagination";

export default function QRCampaignManagement() {
  return (
    <>
      <UseTitle formattedTitle="QR Campaign Mnagement | Recruiting Onboarding System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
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
                            Keyword
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Recruiter
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select</option>
                            <option selected> James Smith</option>
                            <option selected>Michael Davis</option>
                            <option selected>Mary Wilson</option>
                            <option selected>Jackob Brown</option>
                          </select>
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
                            Location
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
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
            <div className="mt-2 text-end">
              <button
                className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"
                data-bs-toggle="modal"
                data-bs-target="#addNewQR"
              >
                <i className="ri-add-line label-icon align-middle me-1" />
                Add New QR/Campaign
              </button>
            </div>
            {/* search filter end */}
            <div className="row mt-2">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-0 p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th>Code</th>
                            <th>Campaign</th>
                            <th>Location</th>
                            <th>Jobsource</th>
                            <th>Recruiter</th>
                            <th className="w-160 text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>1245</td>
                            <td>Campaign 1</td>
                            <td>Brooklyn</td>
                            <td>Jobsource 1</td>
                            <td>James Smith</td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="Link"
                              >
                                <i className="ri-links-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Get QR"
                              >
                                <i className="ri-qr-code-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>5263</td>
                            <td>Campaign 2</td>
                            <td>NY</td>
                            <td>Jobsource 1</td>
                            <td>Michael Davis</td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="Link"
                              >
                                <i className="ri-links-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Get QR"
                              >
                                <i className="ri-qr-code-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4526</td>
                            <td>Campaign 3</td>
                            <td>Arizona</td>
                            <td>Jobsource 3</td>
                            <td>Mary Wilson</td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="Link"
                              >
                                <i className="ri-links-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Get QR"
                              >
                                <i className="ri-qr-code-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>2536</td>
                            <td>Campaign 3</td>
                            <td>Alaska</td>
                            <td>Jobsource 3</td>
                            <td>Kenneth Moore</td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="Link"
                              >
                                <i className="ri-links-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Get QR"
                              >
                                <i className="ri-qr-code-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4036</td>
                            <td>Campaign 3</td>
                            <td>NY</td>
                            <td>Jobsource 5</td>
                            <td>Patricia Thomas</td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="Link"
                              >
                                <i className="ri-links-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Get QR"
                              >
                                <i className="ri-qr-code-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4526</td>
                            <td>Campaign 3</td>
                            <td>Arizona</td>
                            <td>Jobsource 3</td>
                            <td>Mary Wilson</td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="Link"
                              >
                                <i className="ri-links-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Get QR"
                              >
                                <i className="ri-qr-code-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>2536</td>
                            <td>Campaign 3</td>
                            <td>Alaska</td>
                            <td>Jobsource 3</td>
                            <td>Kenneth Moore</td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="Link"
                              >
                                <i className="ri-links-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Get QR"
                              >
                                <i className="ri-qr-code-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>4036</td>
                            <td>Campaign 3</td>
                            <td>NY</td>
                            <td>Jobsource 5</td>
                            <td>Patricia Thomas</td>
                            <td className="sm-btn text-end">
                              <button
                                className="btn btn-warning  btn-warning-new btn-sm me-1"
                                data-tooltip="Edit"
                              >
                                <i className="ri-pencil-line text-white" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="Delete"
                              >
                                <i className="ri-delete-bin-line label-icon align-middle" />
                              </button>
                              <button
                                className="btn btn-success btn-success-new  btn-sm me-1"
                                data-tooltip="Link"
                              >
                                <i className="ri-links-line label-icon align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary btn-primary-new  btn-sm me-1"
                                data-tooltip="Get QR"
                              >
                                <i className="ri-qr-code-line label-icon align-middle" />
                              </button>
                            </td>
                          </tr>
                        </tbody>
                        {/* end tbody */}
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <Pagination className="mb-5" /> */}
            {/* container-fluid */}
          </div>
        </div>
        {/* End Page-content */}
      </div>

      {/* Add New QR/Campaign */}
      <div
        className="modal fade zoomIn"
        id="addNewQR"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="createFolderModalLabel">
                Add New QR/Campaign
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
                    <div className="mb-3">
                      <label
                        htmlFor="foldername-input"
                        className="form-contrl mb-0"
                      >
                        Code<span className="red">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        defaultValue
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label
                        htmlFor="foldername-input"
                        className="form-contrl mb-0"
                      >
                        Campaign<span className="red">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        defaultValue
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label
                        htmlFor="foldername-input"
                        className="form-contrl mb-0"
                      >
                        Location
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                      />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label
                        htmlFor="foldername-input"
                        className="form-contrl mb-0"
                      >
                        Job Source
                      </label>
                      <select className="form-select form-select-sm">
                        <option selected>Select</option>
                        <option>Job Source 1</option>
                        <option>Job Source 2</option>
                        <option>Job Source 3</option>
                        <option>Job Source 4</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label
                        htmlFor="foldername-input"
                        className="form-contrl mb-0"
                      >
                        Recuiter<span className="red">*</span>
                      </label>
                      <select className="form-select form-select-sm">
                        <option selected>Select</option>
                        <option>James Smith</option>
                        <option>Michael Davis</option>
                        <option>Mary Wilson</option>
                        <option>Jackob Brown</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label
                        htmlFor="foldername-input"
                        className="form-contrl mb-0"
                      >
                        Logo
                      </label>
                      <input
                        type="file"
                        className="form-control form-control-sm w-100 w-100"
                        aria-label="file example"
                        required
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
