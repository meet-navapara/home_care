import React from "react";
import NavTop from "../NavTop/NavTop";
import Filter from "../Filter/Filter";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function CaregiverPto() {
  return (
    <>
      <UseTitle formattedTitle="Caregiver PTO | PTO System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-3">
              <div className="row breadcrumbs-top my-3">
                <div className="col-auto ">
                  <span className="bg-[#e7683a] px-[7px] ">&nbsp;</span>
                  &nbsp; &nbsp;Approved
                </div>
                <div className="col-auto">
                  <span className="bg-[#ff0080] px-[7px]">&nbsp;</span>
                  &nbsp; &nbsp;Pending
                </div>
              </div>

              <Filter />

              {/*calendar conotent start*/}
              <div className="card mt-2">
                <div className="card-body p-0 caregiver-calendar">
                  <div id="fc-event-colors" className="admin-calendar" />
                </div>
              </div>
              {/* container-fluid */}
            </div>
          </div>
          {/* End Page-content */}
        </div>
        {/* end main content*/}
      </div>

      <div>
        {/*modal*/}
        <div
          className="modal fade text-left"
          id="default"
          tabIndex={-1}
          role="dialog"
          aria-labelledby="myModalLabel1"
          aria-hidden="true"
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header py-2 px-3 bg-success-subtle brn-bg">
                <h5 className="modal-title" id="createFolderModalLabel">
                  Edit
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
                    <div className="col-12 col-sm-6 col-lg-6 mb-3">
                      <label className="mb-0" htmlFor="users-list-verified">
                        First Name
                      </label>
                      <input
                        className="form-control form-control-sm w-100 w-100"
                        type="text"
                        placeholder="First Name"
                      />
                    </div>
                    <div className="col-12 col-sm-6 col-lg-6 mb-3">
                      <label className="mb-0" htmlFor="users-list-role">
                        Last Name
                      </label>
                      <input
                        className="form-control form-control-sm w-100 w-100"
                        type="text"
                        placeholder="Last Name"
                      />
                    </div>
                    <div className="col-6 mb-3">
                      <label className="mb-0">Arrival Time</label>
                      <select
                        className="form-select form-select-sm"
                        id="hide_search"
                      >
                        <option value="AK">10:15 AM</option>
                        <option value="HI">10:30 AM</option>
                        <option value="HI">10:45 AM</option>
                        <option value="HI">11:00 AM</option>
                        <option value="HI">11:15 AM</option>
                        <option value="HI">11:30 AM</option>
                        <option value="HI">11:45 AM</option>
                      </select>
                    </div>
                    <div className="col-6 mb-3">
                      <label className="mb-0">Departure Time</label>
                      <select
                        className="form-select form-select-sm"
                        id="hide_search"
                      >
                        <option value="AK">10:15 AM</option>
                        <option value="HI">10:30 AM</option>
                        <option value="HI">10:45 AM</option>
                        <option value="HI">11:00 AM</option>
                        <option value="HI">11:15 AM</option>
                        <option value="HI">11:30 AM</option>
                        <option value="HI">11:45 AM</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div className="form-group mb-0">
                        <label className="mb-0" htmlFor="date1">
                          Start Date:
                        </label>
                        <input
                          className="form-control form-control-sm w-100 w-100"
                          type="date"
                          id="date1"
                        />
                      </div>
                    </div>
                    <div className="col-md-6 mb-2">
                      <div className="form-group mb-0">
                        <label className="mb-0" htmlFor="date1">
                          End Date:
                        </label>
                        <input
                          className="form-control form-control-sm w-100 w-100"
                          type="date"
                          id="date1"
                        />
                      </div>
                    </div>
                    <div className="col-12 mb-3">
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
                  id="addFolderBtn-close"
                  aria-label="Close"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-success btn-success-new btn-sm text-white"
                >
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          id="viewModal"
          className="modal fade visits-modal-c-pto"
          tabIndex={-1}
          role="dialog"
        >
          <div className="modal-dialog" role="document">
            <div className="modal-content">
              <div className="modal-header py-2 px-3 bg-success-subtle">
                <h5 className="modal-title">Visits Scheduled </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  id="addFolderBtn-close"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <ul className="list-style-1">
                  <li>
                    <label className="custom-label mb-0">Patient Name:</label>
                    John Doe
                  </li>
                  <li>
                    <label className="custom-label mb-0">
                      Patient Address:
                    </label>
                    47 W Lorem Street, New York NY 10001 USA
                  </li>
                  <li>
                    <label className="custom-label mb-0">
                      Scheduled Start and End Time:
                    </label>
                    12:20 PM - 04:30 PM
                  </li>
                </ul>
              </div>
              <div className="modal-footer bg-light pt-2 pb-2">
                <button
                  type="button"
                  className="btn btn-danger btn-danger-new btn-sm text-white"
                  data-bs-dismiss="modal"
                  id="addFolderBtn-close"
                  aria-label="Close"
                >
                  <i className="ri-close-line align-bottom" />
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
