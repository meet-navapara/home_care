import React from "react";
import { Link, useLocation } from "react-router-dom";
import NavTop from "../NavTop/NavTop";
import {
  RecruiterLeadsChart,
  RecruitOnboardingChart,
} from "../../../../Chart/RequiritingOnboarding/RequiritingOnboarding";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function RecruitingOnboardingDashboard() {
  return (
    <>
      <UseTitle formattedTitle="Dashboard | Recruiting Onboarding System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          {/*main contanet start*/}
          <div className="container-fluid">
            <div className="row mt-3">
              <div className="col-12">
                <div className="card-body p-0">
                  <div className="row row-cols-xxl-3 row-cols-md-3 row-cols-1 g-2">
                    <div className="col">
                      <div className="card card-animate bg-success-new card-height-100">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white mb-0">
                                Total Leads
                              </h4>
                            </div>
                          </div>
                          <div className="d-flex mb-2 mt-3">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 7 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">100</p>
                            </div>
                          </div>
                          {/* end */}
                          <div className="d-flex mb-2">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 30 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">200</p>
                            </div>
                          </div>
                          {/* end */}
                          <div className="d-flex">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 90 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">300</p>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                    <div className="col">
                      <div className="card card-animate card-height-100 bg-info-new">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white mb-0">
                                Total Applicants
                              </h4>
                            </div>
                          </div>
                          <div className="d-flex mb-2 mt-3">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 7 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">100</p>
                            </div>
                          </div>
                          {/* end */}
                          <div className="d-flex mb-2">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 30 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">200</p>
                            </div>
                          </div>
                          {/* end */}
                          <div className="d-flex">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 90 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">300</p>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                    <div className="col-lg-3">
                      <div className="card card-animate bg-warning-new">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white mb-0">
                                Total Hires
                              </h4>
                            </div>
                          </div>
                          <div className="d-flex mb-2 mt-3">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 7 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">100</p>
                            </div>
                          </div>
                          {/* end */}
                          <div className="d-flex mb-2">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 30 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">200</p>
                            </div>
                          </div>
                          {/* end */}
                          <div className="d-flex">
                            <div className="flex-grow-1">
                              <p className="text-truncate text-white fs-14 mb-0">
                                Last 90 Days
                              </p>
                            </div>
                            <div className="flex-shrink-0">
                              <p className="mb-0 text-white">300</p>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*graph start*/}
            </div>
            <div className="row mb-4">
              <div className="col-xl-4">
                <div className="card card-height-100 brdr-radius card-animate">
                  <div className="card-header  card-header-title ">
                    <div className="row">
                      <div className="col-auto">
                        <h4 className="mb-0 text-theme-red fw-600">
                          Leads By Location
                        </h4>
                      </div>
                      <div className="col-auto ms-auto ps-0">
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select</option>
                            <option>Brooklyn</option>
                            <option>Queens</option>
                            <option>Manhattan</option>
                            <option>Staten Island</option>
                            <option>Bronx</option>
                            <option>Rockaway</option>
                            <option>Suffolk County</option>
                            <option>Rockland County</option>
                            <option>Nassau County</option>
                            <option>Westchester County</option>
                            <option>Putnam County</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* end card header */}
                  <div className="card-body">
                    <div className="col-12">
                      <div className="text-center">
                        <img
                          src="/src/assets/images/leads-location.png"
                          className="img-fluid m-auto"
                          alt="true"
                          width="250px"
                        />
                      </div>
                    </div>
                    <div className="pt-2">
                      <div className="progress progress-lg rounded-pill leadLocationContent">
                        <div
                          className="progress-bar"
                          role="progressbar"
                          aria-valuenow={25}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                        <div
                          className="progress-bar"
                          role="progressbar"
                          aria-valuenow={18}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                        <div
                          className="progress-bar"
                          role="progressbar"
                          aria-valuenow={22}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        />
                      </div>
                    </div>
                    {/* end */}
                    <table className="table table-borderless table-height mt-3">
                      <tbody>
                        <tr className="timesheet-discipline-green">
                          <td className="py-2 fw-medium">
                            <i className="ri-checkbox-blank-circle-fill text-success-new align-middle me-2" />
                            Last 7 Days
                          </td>
                          <td className="text-end py-2 text-muted">243</td>
                        </tr>
                        <tr className="timesheet-discipline-warning">
                          <td className="py-2 fw-medium">
                            <i className="ri-checkbox-blank-circle-fill text-info-new align-middle me-2" />
                            Last 30 Days
                          </td>
                          <td className="text-end py-2 text-muted">1785</td>
                        </tr>
                        <tr className="timesheet-discipline-danger">
                          <td className="py-2 fw-medium">
                            <i className="ri-checkbox-blank-circle-fill text-warning-new align-middle me-2" />
                            Last 90 Days
                          </td>
                          <td className="text-end py-2 text-muted">8214</td>
                        </tr>
                      </tbody>
                    </table>
                    {/* end */}
                  </div>
                </div>
              </div>
              <RecruiterLeadsChart />
              <RecruitOnboardingChart />
              <div className="col-xl-6">
                <div className="card  brdr-radius card-animate">
                  <div className="card-header  card-header-title ">
                    <div className="row">
                      <div className="col-auto">
                        <h4 className="mb-0 text-theme-red fw-600">
                          Recent Activities
                        </h4>
                      </div>
                    </div>
                  </div>
                  {/* end card header */}
                  <div
                    className="card-body loadmore-content pb-0 pt-3 list-grid-area dlab-scroll recent-activity-wrapper"
                    id="RecentActivityContent"
                  >
                    <h4 className="mb-3">Today</h4>
                    <div className>
                      <div className="d-flex recent-activity">
                        <span className="me-3 activity">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                          >
                            <circle cx="8.5" cy="8.5" r="8.5" fill="#0a91d5" />
                          </svg>
                        </span>
                        <div className="d-flex align-items-center list-item-bx">
                          <div className="icon-img-bx">
                            <img
                              src="/src/assets/images/cargiver-chat.png"
                              className="rounded-circle avatar-xs"
                              alt="true"
                            />
                          </div>
                          <div className="ms-3 w-100 d-flex justify-content-between">
                            <h6 className="mb-0 ft-14">
                              Caregiver James Smith (9090) submitted his annual
                              health assessment
                            </h6>
                            <p className="mb-0 text-muted recent-message-tb">
                              8 min ago
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex recent-activity">
                        <span className="me-3 activity">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                          >
                            <circle cx="8.5" cy="8.5" r="8.5" fill="#e7683a" />
                          </svg>
                        </span>
                        <div className="d-flex align-items-center list-item-bx">
                          <div className="icon-img-bx">
                            <img
                              src="/src/assets/images/users/avatar-1.jpg"
                              className="rounded-circle avatar-xs"
                              alt="true"
                            />
                          </div>
                          <div className="ms-3 w-100 d-flex justify-content-between">
                            <h6 className="mb-0 ft-14">
                              Alice Black Pushed James Smith (9090) Annual Eval
                              to HHA Exchange
                            </h6>
                            <p className="mb-0 text-muted recent-message-tb">
                              8 min ago
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex recent-activity">
                        <span className="me-3 activity">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                          >
                            <circle cx="8.5" cy="8.5" r="8.5" fill="#04a4a8" />
                          </svg>
                        </span>
                        <div className="d-flex align-items-center list-item-bx">
                          <div className="icon-img-bx">
                            <img
                              src="/src/assets/images/cargiver-chat.png"
                              className="rounded-circle avatar-xs"
                              alt="true"
                            />
                          </div>
                          <div className="ms-3 w-100 d-flex justify-content-between">
                            <h6 className="mb-0 ft-14">
                              100 Annual Health Assessment were sent
                            </h6>
                            <p className="mb-0 text-muted recent-message-tb">
                              8 min ago
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex recent-activity recent-activity-last">
                        <span className="me-3">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width={17}
                            height={17}
                            viewBox="0 0 17 17"
                          >
                            <circle cx="8.5" cy="8.5" r="8.5" fill="#baa713" />
                          </svg>
                        </span>
                        <div className="d-flex align-items-center list-item-bx ">
                          <div className="icon-img-bx">
                            <img
                              src="/src/assets/images/users/avatar-1.jpg"
                              className="rounded-circle avatar-xs"
                              alt="true"
                            />
                          </div>
                          <div className="ms-3 w-100 d-flex justify-content-between">
                            <h6 className="mb-0 ft-14">
                              General caregiver was sent to the staff
                            </h6>
                            <p className="mb-0 text-muted recent-message-tb">
                              8 min ago
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer border-0 text-end pb-3 pt-0">
                    <button className="btn btn-primary btn-primary-new shadow merge_ticket ft-14 btn-padding">
                      View More
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-xl-6">
                <div className="card card-height-100 brdr-radius card-animate">
                  <div className="card-header  card-header-title ">
                    <div className="row">
                      <div className="col-auto">
                        <h4 className="mb-0 text-theme-red fw-600">
                          New Leads
                        </h4>
                      </div>
                      <div className="col-auto ms-auto">
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Last 7 Days</option>
                            <option value={1}>Last 30 Days</option>
                            <option value={2}>Last 90 Days</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* end card header */}
                  <div className="card-body pt-0 mt-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm">
                        <thead className="table-light">
                          <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Location</th>
                            <th>Candidate Type</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>Smith Jack</td>
                            <td>95215477</td>
                            <td>Brooklyn</td>
                            <td>Type 1</td>
                          </tr>
                          <tr>
                            <td>Tina</td>
                            <td>965214201</td>
                            <td>Putnam County</td>
                            <td>Type 2</td>
                          </tr>
                          <tr>
                            <td>Joseph</td>
                            <td>9854215425</td>
                            <td>Manhattan</td>
                            <td>Type 3</td>
                          </tr>
                          <tr>
                            <td>Smith Jhon</td>
                            <td>9652142514</td>
                            <td>Rockaway</td>
                            <td>Type 4</td>
                          </tr>
                          <tr>
                            <td>Brown</td>
                            <td>985421422</td>
                            <td>Rockaway</td>
                            <td>Type 5</td>
                          </tr>
                          <tr>
                            <td>Smith Jack</td>
                            <td>95215477</td>
                            <td>Brooklyn</td>
                            <td>Type 1</td>
                          </tr>
                          <tr>
                            <td>Tina</td>
                            <td>965214201</td>
                            <td>Putnam County</td>
                            <td>Type 2</td>
                          </tr>
                          <tr>
                            <td>Joseph</td>
                            <td>9854215425</td>
                            <td>Manhattan</td>
                            <td>Type 3</td>
                          </tr>
                          <tr>
                            <td>Joseph</td>
                            <td>9854215425</td>
                            <td>Manhattan</td>
                            <td>Type 3</td>
                          </tr>
                          <tr>
                            <td>Joseph</td>
                            <td>9854215425</td>
                            <td>Manhattan</td>
                            <td>Type 3</td>
                          </tr>
                        </tbody>
                        {/* end tbody */}
                      </table>
                      {/* end table */}
                    </div>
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
    </>
  );
}
