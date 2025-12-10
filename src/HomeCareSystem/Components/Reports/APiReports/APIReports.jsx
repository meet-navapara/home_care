import React from "react";
import { RiAddLine, RiDeleteBin5Line, RiPencilLine } from "react-icons/ri";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function APIReports() {
  let smsData = [
    {
      apiName: "Open library	",
      date: "10/12/2024",
    },
    {
      apiName: "Openweathermap	",
      date: "12/10/2024",
    },
    {
      apiName: "Fun Translations	",
      date: "15/10/2024",
    },
    {
      apiName: "DRF Exchange	",
      date: "12/11/2024",
    },
    {
      apiName: "Openweathermap",
      date: "18/10/2024",
    },
    {
      apiName: "Fun Translations	",
      date: "10/12/2024",
    },
    {
      apiName: "Houndify",
      date: "12/10/2024",
    },
    {
      apiName: "Alpha Vantage API	",
      date: "15/10/2024",
    },
  ];
  return (
    <div>
      <UseTitle formattedTitle="API Report" />
      {/* ============================================================== */}
      {/* Start right Content here */}
      {/* ============================================================== */}
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-[20px]">
              <div className="row">
                <div className="col-12">
                  <div className="card mb-3">
                    <div className="card-body p-0">
                      <div
                        className="accordion accordion-flush border p-0 filter-block-list"
                        id="accordionFlushExample"
                      >
                        <div className="accordion-item">
                          <h2 className="accordion-header">
                            <button
                              className="accordion-button collapsed pading-filter-heading"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#flush-collapseOne"
                              aria-expanded="false"
                              aria-controls="flush-collapseOne"
                            >
                              <h5 className="mb-0">Filter</h5>
                            </button>
                          </h2>
                          <div
                            id="flush-collapseOne"
                            className="accordion-collapse visible collapse"
                            data-bs-parent="#accordionFlushExample"
                          >
                            <div className="accordion-body">
                              <div className="row gy-1">
                                <div className="col-xl-2 col-sm-6 mb-2">
                                  <label className="mb-0" htmlFor="category">
                                    Phone Number
                                  </label>
                                  <input
                                    autoComplete="off"
                                    type="text"
                                    className="form-control form-control-sm w-100 w-100"
                                    id="exampleFormControlInput1"
                                    placeholder="Phone Number"
                                  />
                                </div>
                                <div className="col-xl-2 col-sm-6 mb-2">
                                  <label className="mb-0" htmlFor="category">
                                    Date
                                  </label>
                                  <input
                                    autoComplete="off"
                                    className="form-control form-control-sm w-100 w-100"
                                    type="text"
                                    name="daterange"
                                    defaultValue
                                  />
                                </div>
                                <div className="col-xl-auto col-sm-6 ">
                                  <div className="pt-lg-mn-15 flex gap-1">
                                    <button
                                      type="submit"
                                      className="btn btn-primary btn-primary-new btn-sm-new"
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
                      {/* search filter end */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="row gy-0 mb-3">
                <div className="col-xxl-12 col-md-12">
                  <div className="text-end">
                    <button
                      type="button"
                      className="btn btn-success inline-flex items-center btn-success-new btn-padding ft-13  btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#addSMSReport"
                    >
                      <RiAddLine className="inline-block" /> Add SMS Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-[10px] p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>ID</th>
                            <th>Phone Number</th>
                            <th>Date</th>
                            <th className="w-90 text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {smsData.map((item, i) => {
                            return (
                              <tr>
                                <td>{i + 1}</td>
                                <td>{item.apiName}</td>
                                <td>{item.date}</td>
                                <td className="sm-btn action-buttons text-end">
                                  <div className="flex gap-1 justify-end">
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-primary-new  btn-sm"
                                      data-bs-toggle="modal"
                                      data-bs-target="#editSMSReport"
                                    >
                                      <a href="#;" data-tooltip="Edit">
                                        <i className="ri-pencil-line label-icon align-middle"></i>
                                      </a>
                                    </button>
                                    <button
                                      type="button"
                                      className="btn btn-danger btn-danger-new  btn-sm"
                                      data-tooltip="Delete"
                                    >
                                    <i className="ri-delete-bin-line label-icon align-middle"></i>
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* container-fluid */}
            <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-2">
              <div className="col-sm">
                <div className="text-muted">
                  Showing <span className="fw-semibold">10</span> of{" "}
                  <span className="fw-semibold">25</span>
                  Results
                </div>
              </div>
              <div className="col-sm-auto  mt-3 mt-sm-0">
                <ul className="pagination pagination-separated pagination-sm mb-0 justify-content-center">
                  <li className="page-item disabled">
                    <a href="#" className="page-link">
                      ←
                    </a>
                  </li>
                  <li className="page-item">
                    <a href="#" className="page-link">
                      1
                    </a>
                  </li>
                  <li className="page-item active">
                    <a href="#" className="page-link">
                      2
                    </a>
                  </li>
                  <li className="page-item">
                    <a href="#" className="page-link">
                      3
                    </a>
                  </li>
                  <li className="page-item">
                    <a href="#" className="page-link">
                      →
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* End Page-content */}

        <div>
          {/* modal start*/}
          <div
            className="modal fade zoomIn chatbox-modal"
            id="addSMSReport"
            tabIndex={-1}
            aria-labelledby="createFolderModalLabel"
            aria-hidden="true"
            data-bs-backdrop="static"
            data-bs-keyboard="false"
          >
            <div className="modal-dialog modal-dialog-centered modal-md">
              <div className="modal-content border-0">
                <div className="modal-header p-3 bg-success-subtle brn-bg">
                  <h5 className="modal-title" id="#">
                    Add SMS Report
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    id="addFolderBtn-close"
                    aria-label="Close"
                  />
                </div>
                <div className="modal-body p-3">
                  <div className="row ">
                    <div className="col-lg-6 mb-3">
                      <label htmlFor="basiInput" className="form-label mb-0">
                        Phone Number
                      </label>
                      <div className="input-group">
                        <input
                          autoComplete="off"
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="inlineFormInputGroupUsername"
                          placeholder="Phone Number"
                        />
                      </div>
                    </div>
                    <div className="col-lg-6 mb-3">
                      <label htmlFor="basiInput" className="form-label mb-0">
                        Date
                      </label>
                      <div className="input-group">
                        <input
                          autoComplete="off"
                          className="form-control form-control-sm w-100 w-100"
                          type="text"
                          name="birthday"
                          defaultValue
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer m-0 bg-light">
                  <div className="hstack gap-2 justify-content-end mt-3">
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
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*-edit sms report modl*/}
          <div
            className="modal fade zoomIn chatbox-modal"
            id="editSMSReport"
            tabIndex={-1}
            aria-labelledby="createFolderModalLabel"
            aria-hidden="true"
            data-bs-backdrop="static"
            data-bs-keyboard="false"
          >
            <div className="modal-dialog modal-dialog-centered modal-md">
              <div className="modal-content border-0">
                <div className="modal-header p-3 bg-success-subtle brn-bg">
                  <h5 className="modal-title" id="#">
                    Edit SMS Report
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    id="addFolderBtn-close"
                    aria-label="Close"
                  />
                </div>
                <div className="modal-body p-3">
                  <div className="row ">
                    <div className="col-lg-6 mb-3">
                      <label htmlFor="basiInput" className="form-label mb-0">
                        Phone Number
                      </label>
                      <div className="input-group">
                        <input
                          autoComplete="off"
                          type="text"
                          className="form-control form-control-sm w-100 w-100"
                          id="inlineFormInputGroupUsername"
                          placeholder="Phone Number"
                        />
                      </div>
                    </div>
                    <div className="col-lg-6 mb-3">
                      <label htmlFor="basiInput" className="form-label mb-0">
                        Date
                      </label>
                      <div className="input-group">
                        <input
                          autoComplete="off"
                          className="form-control form-control-sm w-100 w-100"
                          type="text"
                          name="birthday"
                          defaultValue
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer m-0 bg-light">
                  <div className="hstack gap-2 justify-content-end mt-3">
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
                      Update
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/*edit sms report modal*/}
        </div>

        <footer className="footer">
          <div className="container-fluid">
            <div className="row">
              <div className="col-sm-6">© Home Care Tool Box.</div>
            </div>
          </div>
        </footer>
      </div>
      {/* end main content*/}
    </div>
  );
}
