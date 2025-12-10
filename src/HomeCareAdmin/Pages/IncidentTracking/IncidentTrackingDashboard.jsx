import React from "react";
import IncidentTrackingNavbar from "./IncidentTrackingNavbar";
import avatar from "../../../assets/images/cargiver-chat.png";
import { IncidentTrackingChart } from "../../../Chart/IncidentTrackingChart";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function IncidentTracking() {
  return (
    <>
    <UseTitle formattedTitle="Dashboard | Incident Tracking" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-3">
              <div className="col">
                <div className="h-100">
                  <div className="row">
                    <div className="col-xl-12">
                      <div className>
                        <div className="card-body p-0">
                          <div className="row row-cols-xxl-4 row-cols-md-3 row-cols-1 g-2">
                            <div className="col">
                              <div className="card card-animate bg-info-new">
                                <div className="card-body">
                                  <div className="d-flex align-items-center">
                                    <div className="flex-grow-1 overflow-hidden">
                                      <h4 className=" fw-medium text-white text-truncate mb-0">
                                        Total Incidents
                                      </h4>
                                    </div>
                                  </div>
                                  <div className="d-flex align-items-end justify-content-between mt-4">
                                    <div>
                                      <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                                        <span data-target>100</span>
                                      </h4>
                                    </div>
                                    <div className="avatar-sm flex-shrink-0">
                                      <span className="avatar-title bg-white rounded fs-3">
                                        <i className="bx bxs-ambulance text-dark" />
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col">
                              <div className="card card-animate bg-success-new">
                                <div className="card-body">
                                  <div className="d-flex align-items-center">
                                    <div className="flex-grow-1 overflow-hidden">
                                      <h4 className=" fw-medium text-white text-truncate mb-0">
                                        Incidents Last 7 Days
                                      </h4>
                                    </div>
                                  </div>
                                  <div className="d-flex align-items-end justify-content-between mt-4">
                                    <div>
                                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                        <span>100</span>
                                      </h4>
                                    </div>
                                    <div className="avatar-sm flex-shrink-0">
                                      <span className="avatar-title bg-white rounded fs-3">
                                        <i className="bx bx-dice-1 text-dark" />
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col">
                              <div className="card card-animate bg-warning-new">
                                <div className="card-body">
                                  <div className="d-flex align-items-center">
                                    <div className="flex-grow-1 overflow-hidden">
                                      <h4 className=" fw-medium text-white text-truncate mb-0">
                                        Incidents Last 30 Days
                                      </h4>
                                    </div>
                                  </div>
                                  <div className="d-flex align-items-end justify-content-between mt-4">
                                    <div>
                                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                        <span>100</span>
                                      </h4>
                                    </div>
                                    <div className="avatar-sm flex-shrink-0">
                                      <span className="avatar-title bg-white rounded fs-3">
                                        <i className="bx bx-dice-2 text-dark" />
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col">
                              <div className="card card-animate bg-primary-new">
                                <div className="card-body">
                                  <div className="d-flex align-items-center">
                                    <div className="flex-grow-1 overflow-hidden">
                                      <h4 className=" fw-medium text-white text-truncate mb-0">
                                        Incidents Last 90 Days
                                      </h4>
                                    </div>
                                  </div>
                                  <div className="d-flex align-items-end justify-content-between mt-4">
                                    <div>
                                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                        <span>100</span>
                                      </h4>
                                    </div>
                                    <div className="avatar-sm flex-shrink-0">
                                      <span className="avatar-title bg-white rounded fs-3">
                                        <i className="bx  bx bx-dice-3 text-dark" />
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <IncidentTrackingChart />
                    <div className="col-xl-6">
                      <div className="card card-height-100 brdr-radius card-animate ">
                        <div className="card-header card-header-title">
                          <div className="row">
                            <div className="col">
                              <h4 className="mb-0  text-theme-red fw-600">
                                Patients with Most Incidents
                              </h4>
                            </div>
                            <div className="col-auto">
                              <button className="btn btn-success btn-success-new shadow  btn-xs btn-padding ">
                                Export
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="card-body">
                          <div className="row">
                            <table className="table table-borderless">
                              <thead>
                                <tr>
                                  <th width="40%">Patient Name</th>
                                  <th width="30%">Admission ID</th>
                                  <th width="30%" className="text-center">
                                    Number of Incidents
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr className="timesheet-discipline-green">
                                  <td width="40%" className=" fw-medium">
                                    <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                                    Pam Pink
                                  </td>
                                  <td width="30%" className="text-muted">
                                    ABC-987654321
                                  </td>
                                  <td
                                    width="30%"
                                    className="text-center text-muted"
                                  >
                                    10
                                  </td>
                                </tr>
                                <tr className="timesheet-discipline-warning">
                                  <td width="40%" className="py-2 fw-medium">
                                    <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                    Sam Red
                                  </td>
                                  <td width="30%" className="text-muted">
                                    XYZ-987654321
                                  </td>
                                  <td
                                    width="30%"
                                    className="text-center text-muted"
                                  >
                                    2
                                  </td>
                                </tr>
                                <tr className="timesheet-discipline-danger">
                                  <td width="40%" className="py-2 fw-medium">
                                    <i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2" />
                                    Susan Black
                                  </td>
                                  <td width="30%" className="text-muted">
                                    ABC-912654321
                                  </td>
                                  <td
                                    width="30%"
                                    className="text-center text-muted"
                                  >
                                    100
                                  </td>
                                </tr>
                                <tr className="timesheet-discipline-warning">
                                  <td width="40%" className="py-2 fw-medium">
                                    <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                    Luke Berry
                                  </td>
                                  <td width="30%" className="text-muted">
                                    ABC-987657821
                                  </td>
                                  <td
                                    width="30%"
                                    className="text-center text-muted"
                                  >
                                    50
                                  </td>
                                </tr>
                                <tr className="timesheet-discipline-info">
                                  <td width="40%" className="py-2 fw-medium">
                                    <i className="ri-checkbox-blank-circle-fill text-info align-middle me-2" />
                                    Victor Cameron
                                  </td>
                                  <td width="30%" className="text-muted">
                                    ZBX-987654321
                                  </td>
                                  <td
                                    width="30%"
                                    className="text-center text-muted"
                                  >
                                    1
                                  </td>
                                </tr>
                                <tr className="timesheet-discipline-warning">
                                  <td width="40%" className="py-2 fw-medium">
                                    <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                    Luke Berry
                                  </td>
                                  <td width="30%" className="text-muted">
                                    UYK-987654321
                                  </td>
                                  <td
                                    width="30%"
                                    className="text-center text-muted"
                                  >
                                    0
                                  </td>
                                </tr>
                                <tr className="timesheet-discipline-info">
                                  <td width="40%" className="py-2 fw-medium">
                                    <i className="ri-checkbox-blank-circle-fill text-info align-middle me-2" />
                                    Victor Cameron
                                  </td>
                                  <td width="30%" className="text-muted">
                                    KUI-980094321
                                  </td>
                                  <td
                                    width="30%"
                                    className="text-center text-muted"
                                  >
                                    1
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="card brdr-radius">
                        <div className="card-header card-header-title">
                          <div className="row">
                            <div className="col">
                              <h4 className="mb-0  text-theme-red fw-600">
                                Recent Activity
                              </h4>
                            </div>
                            <div className="col-auto">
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
                                    src={avatar}
                                    className="rounded-circle avatar-xs"
                                    alt="true"
                                  />
                                </div>
                                <div className="ms-3 w-100 d-flex justify-content-between">
                                  <h6 className="mb-0 ft-14">
                                    New Incident Report Submitted by James Smith
                                    for Patient John Adams ( 909000)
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
                                    src={avatar}
                                    className="rounded-circle avatar-xs"
                                    alt="true"
                                  />
                                </div>
                                <div className="ms-3 w-100 d-flex justify-content-between">
                                  <h6 className="mb-0 ft-14">
                                    Incident Report for patient John Adams
                                    (9090000) was faxed to MLTC{" "}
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
                                    src={avatar}
                                    className="rounded-circle avatar-xs"
                                    alt="true"
                                  />
                                </div>
                                <div className="ms-3 w-100 d-flex justify-content-between">
                                  <h6 className="mb-0 ft-14">
                                    Incident Report for patient John Adams
                                    (900090) is waiting on edits from coordintor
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
                                  <circle
                                    cx="8.5"
                                    cy="8.5"
                                    r="8.5"
                                    fill="#baa713"
                                  />
                                </svg>
                              </span>
                              <div className="d-flex align-items-center list-item-bx ">
                                <div className="icon-img-bx">
                                  <img
                                    src={avatar}
                                    className="rounded-circle avatar-xs"
                                    alt="true"
                                  />
                                </div>
                                <div className="ms-3 w-100 d-flex justify-content-between">
                                  <h6 className="mb-0 ft-14">
                                    New Incident Report Submitted by James Smith
                                    for Patient John Adams ( 909000){" "}
                                  </h6>
                                  <p className="mb-0 text-muted recent-message-tb">
                                    8 min ago
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="card-footer border-0 text-end pt-1">
                          <button className="btn btn-primary btn-primary-new shadow merge_ticket ft-14 btn-padding">
                            View More
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
