import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function PtoSystemSetup() {
  return (
    <>
      <UseTitle formattedTitle="Setup | PTO System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            {/* search filter start */}
            <div className="card mt-3 mb-[20px]">
              <div
                className="card-body accordion accordion-flush p-0"
                id="accordionFlushExample"
              >
                <div className="accordion-item">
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
                      <div className="row gy-2 align-items-center">
                        <div className="col-xxl-2 col-md-6">
                          <div>
                            <label
                              htmlFor="basiInput"
                              className="form-label mb-0"
                            >
                              Type
                            </label>
                            <input
                              type="text"
                              className="form-control form-control-sm w-100 w-100"
                              id="basiInput"
                            />
                          </div>
                        </div>
                        <div className="col-xxl-2 col-md-6">
                          <div className="mt-[20px]">
                            <button
                              type="submit"
                              className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                            >
                              Filter
                            </button>
                            <button
                              type="submit"
                              className="btn btn-danger btn-danger-new btn-sm btn-danger-new fs-13 text-white"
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
            <div className="mb-[10px] me-[5px]">
              <div className="card-body">
                <div className="row gy-4">
                  <div className="col-xxl-12 col-md-12">
                    <div className="text-end">
                      <button
                        type="button"
                        className="ft-13 btn-padding btn btn-success btn-success-new"
                        data-bs-toggle="modal"
                        data-bs-target="#addPTO"
                      >
                        <i className="ri-file-add-line label-icon align-middle pe-2" />
                        Add Type
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-12">
              <div className="card mb-2">
                <div className="card-body p-2">
                  <div className="live-preview">
                    <div className="table-responsive">
                      <table className="table-users table table-striped table-bordered table-responsive-sm table-sm mb-0">
                        <thead className="table-light">
                          <tr>
                            <th scope="col" width="3%">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="formCheck1"
                              />
                            </th>
                            <th scope="col">Type</th>
                            <th width={110} className="text-center">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="formCheck1"
                              />
                            </td>
                            <td>PTO</td>
                            <td className="text-end pe-2">
                              <button
                                data-bs-toggle="modal"
                                data-bs-target="#editPTO"
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm me-1"
                              >
                                <a
                                  className="text-white"
                                  href="#;"
                                  data-tooltip="Edit"
                                >
                                  <i className="ri-pencil-line label-icon label-icon align-middle" />
                                </a>
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new  btn-sm"
                                data-tooltip="Delete"
                              >
                                <a href="#;">
                                  <i className="ri-delete-bin-6-line label-icon align-middle text-white" />
                                </a>
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="formCheck1"
                              />
                            </td>
                            <td>Vacation</td>
                            <td className="text-end pe-2">
                              <button
                                data-bs-toggle="modal"
                                data-bs-target="#editPTO"
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm me-1"
                              >
                                <a
                                  className="text-white"
                                  href="#;"
                                  data-tooltip="Edit"
                                >
                                  <i className="ri-pencil-line label-icon label-icon align-middle" />
                                </a>
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new  btn-sm"
                                data-tooltip="Delete"
                              >
                                <a href="#;">
                                  <i className="ri-delete-bin-6-line label-icon align-middle text-white" />
                                </a>
                              </button>
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="formCheck1"
                              />
                            </td>
                            <td>Sick</td>
                            <td className="text-end pe-2">
                              <button
                                data-bs-toggle="modal"
                                data-bs-target="#editPTO"
                                type="button"
                                className="btn btn-info btn-info-new  btn-sm me-1"
                              >
                                <a
                                  className="text-white"
                                  href="#;"
                                  data-tooltip="Edit"
                                >
                                  <i className="ri-pencil-line label-icon label-icon align-middle" />
                                </a>
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new  btn-sm"
                                data-tooltip="Delete"
                              >
                                <a href="#;">
                                  <i className="ri-delete-bin-6-line label-icon align-middle text-white" />
                                </a>
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                {/* end card-body */}
              </div>
              {/* end card */}
            </div>
            {/* <Pagination /> */}
          </div>
          {/* End Page-content */}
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
      {/* end main content*/}

      <div>
        {/*Add PTO Modal*/}
        <div
          className="modal fade text-left"
          id="addPTO"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="myModalLabel1"
          aria-hidden="true"
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header py-2 px-3 bg-success-subtle brn-bg">
                <h5 className="modal-title" id="createFolderModalLabel">
                  Add Type
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  id="addFolderBtn-close"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body py-2 pt-3">
                <form>
                  <div className="row rounded paddingfilter">
                    <div className="col-md-12 mb-3">
                      <label className="mb-0">Type</label>
                      <select
                        className="form-select form-select-sm"
                        id="hide_search"
                      >
                        <option selected value="AK">
                          Select Type
                        </option>
                        <option value="AK">PTO</option>
                        <option value="HI">Vacation</option>
                        <option value="HI">Sick</option>
                      </select>
                    </div>
                  </div>
                </form>
              </div>
              <div className="modal-footer bg-light pt-2 pb-2">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-sm text-white"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-success btn-success-new btn-sm"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
        {/*Edit type modal*/}
        <div
          className="modal fade text-left"
          id="editPTO"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="myModalLabel1"
          aria-hidden="true"
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header py-2 px-3 bg-success-subtle brn-bg">
                <h5 className="modal-title" id="createFolderModalLabel">
                  Edit Type
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  id="addFolderBtn-close"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body py-2 pt-3">
                <form>
                  <div className="row rounded paddingfilter">
                    <div className="col-md-12 mb-3">
                      <label className="mb-0">Type</label>
                      <select
                        className="form-select form-select-sm"
                        id="hide_search"
                      >
                        <option selected value="AK">
                          Select Type
                        </option>
                        <option value="AK">PTO</option>
                        <option value="HI">Vacation</option>
                        <option value="HI">Sick</option>
                      </select>
                    </div>
                  </div>
                </form>
              </div>
              <div className="modal-footer bg-light pt-2 pb-2">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-sm text-white"
                  data-bs-dismiss="modal"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-success btn-success-new btn-sm"
                >
                  Udpate
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
