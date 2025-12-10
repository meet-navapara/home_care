import React from "react";
import NavTop from "../NavTop/NavTop";
import {
  PTOByDepartment,
  PTOByDiscipline,
} from "../../../../Chart/PTOSystemChart/PTOSystemChart";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function PtoSystemDashboard() {
  return (
    <>
    <UseTitle formattedTitle="Dashboard | PTO System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-3">
              <div className="card-body p-0">
                <div className="row row-cols-xxl-4 row-cols-md-3 row-cols-1 g-2">
                  <div className="col">
                    <div className="card card-animate bg-info-new card-height-100">
                      <div className="card-body d-flex flex-column">
                        <div className="d-flex align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h4 className="fw-medium text-white text-truncate mb-0">
                              Total Staff
                            </h4>
                          </div>
                        </div>
                        <div className="d-flex align-items-end justify-content-between mt-auto ">
                          <div>
                            <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                              <span data-target>1000</span>
                            </h4>
                          </div>
                          <div className="avatar-sm flex-shrink-0">
                            <span className="avatar-title bg-white  rounded fs-3">
                              <i className="ri-file-user-line bx-add-to-queue text-dark" />
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                  </div>
                  <div className="col">
                    <div className="card card-animate bg-primary-new card-height-100">
                      <div className="card-body d-flex flex-column">
                        <div className="d-flex align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h4 className="fw-medium text-white text-truncate mb-0">
                              Total Caregivers{" "}
                            </h4>
                          </div>
                        </div>
                        <div className="d-flex align-items-end justify-content-between mt-auto ">
                          <div>
                            <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                              <span data-target>400</span>
                            </h4>
                          </div>
                          <div className="avatar-sm flex-shrink-0">
                            <span className="avatar-title bg-white  rounded fs-3">
                              <i className="ri-map-pin-user-line bx-add-to-queue text-dark" />
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                  </div>
                  <div className="col">
                    <div className="card card-animate bg-success-new card-height-100">
                      <div className="card-body">
                        <div className="d-flex align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h4 className=" fw-medium text-white mb-0">
                              Office Staff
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
                    <div className="card card-animate bg-warning-new card-height-100">
                      <div className="card-body">
                        <div className="d-flex align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h4 className=" fw-medium text-white mb-0">
                              Total Caregivers Out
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
              {/*second part start*/}
              <div className="row">
                <div className="col-xl-6">
                  <div className="card card-height-100 brdr-radius card-animate">
                    <div className="card-header  card-header-title ">
                      <h4 className="mb-0 text-theme-red fw-600">
                        PTO By Discipline{" "}
                      </h4>
                    </div>
                    <div className="card-body pb-4 mb-2">
                      {/* <canvas id="ts_barChart_14" /> */}
                      <PTOByDiscipline />
                    </div>
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="card card-height-100 brdr-radius card-animate">
                    <div className="card-header  card-header-title ">
                      <h4 className="mb-0 text-theme-red fw-600">
                        PTO By Department{" "}
                      </h4>
                    </div>
                    <div className="card-body pb-4 mb-4">
                      <div className="row mb-2">
                        <div className="col-auto ms-auto">
                          <div className="form-select-new">
                            <select
                              className="form-select form-select-sm"
                              aria-label="Default select example"
                            >
                              <option>Select Department</option>
                              <option>HR</option>
                              <option selected>Coordination</option>
                              <option>NHTD</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* <div id="revenue-expenses-charts1" data-colors="[&quot;#0a91d5&quot;, &quot;#09b570&quot;, &quot;#e7683a&quot;]" data-colors-minimal="[&quot;--vz-primary&quot;, &quot;--vz-info&quot;]" data-colors-interactive="[&quot;--vz-info&quot;, &quot;--vz-primary&quot;]" data-colors-galaxy="[&quot;--vz-primary&quot;, &quot;--vz-secondary&quot;]" data-colors-classic="[&quot;--vz-primary&quot;, &quot;--vz-secondary&quot;]" className="apex-charts" dir="ltr" /> */}
                      <PTOByDepartment />
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-xl-6">
                  <div className="card card-height-100 brdr-radius card-animate ">
                    <div className="card-header card-header-title">
                      <div className="row">
                        <div className="col-auto">
                          <h4 className="mb-0  text-theme-red fw-600">
                            Caregivers With Most PTO Taken
                          </h4>
                        </div>
                        <div className="col-auto ms-auto">
                          <button className="btn btn-success btn-success-new shadow  btn-xs btn-padding ">
                            Export
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="card-body pt-0">
                      <div className="row mt-3">
                        <div className="col-auto ms-auto"></div>
                      </div>
                      <div className>
                        <table className="table table-borderless">
                          <thead>
                            <tr>
                              <th>Caregiver Name</th>
                              <th className="text-center">Caregiver Code</th>
                              <th className="text-center">Time</th>
                              <th width="30%" className="text-center">
                                Dates{" "}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="timesheet-discipline-green">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                                Gordon Abraham
                              </td>
                              <td className="text-center py-2 text-muted">
                                2345
                              </td>
                              <td className="text-center py-2 text-muted">
                                2 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info me-1">
                                  10/11/2024
                                </span>
                                <span className="badge rounded-pill text-bg-info">
                                  12/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                Harry Allan
                              </td>
                              <td className="text-center py-2 text-muted">
                                2456
                              </td>
                              <td className="text-center py-2 text-muted">
                                3 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info me-1">
                                  10/11/2024
                                </span>
                                <span className="badge rounded-pill text-bg-info">
                                  14/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-danger">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2" />
                                Jack Ball
                              </td>
                              <td className="text-center py-2 text-muted">
                                7890
                              </td>
                              <td className="text-center py-2 text-muted">
                                4 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info me-1">
                                  13/11/2024
                                </span>
                                <span className="badge rounded-pill text-bg-info">
                                  15/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                Harry Allan
                              </td>
                              <td className="text-center py-2 text-muted">
                                2456
                              </td>
                              <td className="text-center py-2 text-muted">
                                5 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info">
                                  10/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-green">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                                Gordon Abraham
                              </td>
                              <td className="text-center py-2 text-muted">
                                2345
                              </td>
                              <td className="text-center py-2 text-muted">
                                6 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info me-1">
                                  10/11/2024
                                </span>
                                <span className="badge rounded-pill text-bg-info">
                                  12/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                Harry Allan
                              </td>
                              <td className="text-center py-2 text-muted">
                                2456
                              </td>
                              <td className="text-center py-2 text-muted">
                                3 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info">
                                  12/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-danger">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2" />
                                Jack Ball
                              </td>
                              <td className="text-center py-2 text-muted">
                                7890
                              </td>
                              <td className="text-center py-2 text-muted">
                                3 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info">
                                  12/11/2024
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    {/* end cardbody */}
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="card card-height-100 brdr-radius card-animate ">
                    <div className="card-header card-header-title">
                      <div className="row">
                        <div className="col-7">
                          <h4 className="mb-0  text-theme-red fw-600">
                            Office Staff With Most PTO Taken
                          </h4>
                        </div>
                        <div className="col-3 form-select-new  ms-auto">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option value={1}>Select Department</option>
                            <option value={1}>HR</option>
                            <option value={2}>NHTD</option>
                            <option selected>Coordination</option>
                          </select>
                        </div>
                        <div className="col-2 text-end">
                          <button className="btn btn-success btn-success-new shadow  btn-xs btn-padding ">
                            Export
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="card-body pt-0">
                      <div className="row mt-3">
                        <div className="col-auto ms-auto"></div>
                      </div>
                      <div className>
                        <table className="table table-borderless">
                          <thead>
                            <tr>
                              <th>Name</th>
                              <th className="text-center">Department</th>
                              <th className="text-center">Time</th>
                              <th width="30%" className="text-center">
                                Dates{" "}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="timesheet-discipline-green">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                                John Smith
                              </td>
                              <td className="text-center py-2 text-muted">
                                HR
                              </td>
                              <td className="text-center py-2 text-muted">
                                2 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info me-1">
                                  10/11/2024
                                </span>
                                <span className="badge rounded-pill text-bg-info">
                                  12/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                Michael Johnson
                              </td>
                              <td className="text-center py-2 text-muted">
                                HR
                              </td>
                              <td className="text-center py-2 text-muted">
                                3 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info me-1">
                                  10/11/2024
                                </span>
                                <span className="badge rounded-pill text-bg-info">
                                  14/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-danger">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2" />
                                James Brown
                              </td>
                              <td className="text-center py-2 text-muted">
                                HR
                              </td>
                              <td className="text-center py-2 text-muted">
                                4 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info me-1">
                                  13/11/2024
                                </span>
                                <span className="badge rounded-pill text-bg-info">
                                  15/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                Robert Davis
                              </td>
                              <td className="text-center py-2 text-muted">
                                HR
                              </td>
                              <td className="text-center py-2 text-muted">
                                5 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info">
                                  10/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-green">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                                William Garcia
                              </td>
                              <td className="text-center py-2 text-muted">
                                HR
                              </td>
                              <td className="text-center py-2 text-muted">
                                6 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info me-1">
                                  10/11/2024
                                </span>
                                <span className="badge rounded-pill text-bg-info">
                                  12/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                David Martinez
                              </td>
                              <td className="text-center py-2 text-muted">
                                HR
                              </td>
                              <td className="text-center py-2 text-muted">
                                3 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info">
                                  12/11/2024
                                </span>
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-danger">
                              <td className="py-2 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2" />
                                Richard Wilson
                              </td>
                              <td className="text-center py-2 text-muted">
                                HR
                              </td>
                              <td className="text-center py-2 text-muted">
                                3 Weeks
                              </td>
                              <td className="text-end py-2 text-muted">
                                <span className="badge rounded-pill text-bg-info">
                                  12/11/2024
                                </span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    {/* end cardbody */}
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="card card-recent-activity card-height-100 brdr-radius">
                    <div className="card-header  card-header-title    d-flex justify-content-between align-items-center">
                      <h4 className="mb-0  text-theme-red fw-600">
                        Recent Activity
                      </h4>
                      <div className="form-select-new">
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option selected>Today</option>
                          <option value={1}>Latest</option>
                          <option value={2}>Oldest</option>
                        </select>
                      </div>
                    </div>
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
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#0a91d5"
                              />
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/cargiver-chat.png"
                                className="rounded-circle avatar-xs"
                                alt
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                Caregiver James Smith (9090) requested PTO
                                1/2/2025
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
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#e7683a"
                              />
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/users/avatar-1.jpg"
                                className="rounded-circle avatar-xs"
                                alt
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                Sara Smith (NHTD) requested PTO for 1/1/2025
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
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#04a4a8"
                              />
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/cargiver-chat.png"
                                className="rounded-circle avatar-xs"
                                alt
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                Caregiver Sara Jones (8090) PTO was updated in
                                HHA Exchange for 1/2/2025
                              </h6>
                              <p className="mb-0 text-muted recent-message-tb">
                                8 min ago
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="d-flex recent-activity recent-activity-last">
                          <span className="me-3 activity">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={17}
                              height={17}
                              viewBox="0 0 17 17"
                            >
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#ad4012"
                              />
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/users/avatar-1.jpg"
                                className="rounded-circle avatar-xs"
                                alt
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                John Adams (HR) was approved for PTO on 1/3/2024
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
              </div>
              {/* container-fluid */}
            </div>
          </div>
          {/* End Page-content */}
        </div>
        {/* end main content*/}
      </div>
    </>
  );
}
