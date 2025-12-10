import React from "react";
// import { Link, useLocation } from "react-router-dom";
import NavTop from "../NavTop/NavTop";
import {
  ComplianceChart,
  ComplianceCoordinatorChart,
} from "../../../../Chart/ComplianceManagementChart/ComplianceManagementChart";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function ComplianceManagementDashboard() {
  return (
    <>
    <UseTitle formattedTitle="Dashboard | Compliance Management" />
      <div className="main-content">
        <div className="page-content">
          {/* <NavTop /> */}
          <div className="container-fluid">
            <div className="mt-3">
              <div className="card-body p-0">
                <div className="row row-cols-xxl-4 row-cols-md-3 row-cols-1 g-2">
                  <div className="col">
                    <div className="card card-animate bg-info-new card-height-100">
                      <div className="card-body d-flex flex-column">
                        <div className="d-flex align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h4 className="text-[1.21875rem] fw-medium text-white text-truncate mb-0">
                              Total Items
                            </h4>
                          </div>
                        </div>
                        <div className="d-flex align-items-end justify-content-between mt-auto ">
                          <div>
                            <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                              <span data-target="">1000</span>
                            </h4>
                          </div>
                          <div className="avatar-sm flex-shrink-0">
                            <span className="avatar-title bg-white  rounded fs-3">
                              <i className="bx bx-add-to-queue text-dark"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                      {/*  end card body */}
                    </div>
                  </div>
                  <div className="col">
                    <div className="card card-animate bg-success-new card-height-100">
                      <div className="card-body">
                        <div className="d-flex align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h4 className="text-[1.21875rem] fw-medium text-white mb-0">
                              Last 7 Days
                            </h4>
                          </div>
                        </div>
                        <div className="d-flex mb-2 mt-3">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Sent
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">200</p>
                          </div>
                        </div>
                        {/* end */}
                        <div className="d-flex mb-2">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Received
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">100</p>
                          </div>
                        </div>
                        {/* end */}
                        <div className="d-flex">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Updated
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">75</p>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                  </div>

                  <div className="col">
                    <div className="card card-animate card-height-100 bg-warning-new">
                      <div className="card-body">
                        <div className="d-flex align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h4 className="text-[1.21875rem] fw-medium text-white mb-0">
                              Last 30 Days
                            </h4>
                          </div>
                        </div>
                        <div className="d-flex mb-2 mt-3">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Sent
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">200</p>
                          </div>
                        </div>
                        {/* end */}
                        <div className="d-flex mb-2">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Received
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">100</p>
                          </div>
                        </div>
                        {/* end */}
                        <div className="d-flex">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Updated
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">75</p>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                  </div>

                  <div className="col-lg-3">
                    <div className="card card-animate bg-primary-new card-height-100">
                      <div className="card-body">
                        <div className="d-flex align-items-center">
                          <div className="flex-grow-1 overflow-hidden">
                            <h4 className="text-[1.21875rem] fw-medium text-white mb-0">
                              Last 90 Days
                            </h4>
                          </div>
                        </div>
                        <div className="d-flex mb-2 mt-3">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Sent
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">200</p>
                          </div>
                        </div>
                        {/* end */}
                        <div className="d-flex mb-2">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Received
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">100</p>
                          </div>
                        </div>
                        {/* end */}
                        <div className="d-flex">
                          <div className="flex-grow-1">
                            <p className="leading-[1.5] text-truncate text-white fs-14 mb-0">
                              Updated
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <p className="leading-[1.5] mb-0 text-white">75</p>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                  </div>
                </div>
              </div>

              {/* second part start */}
              <div className="row">
                <div className="col-xl-6">
                  <div className="card card-height-100 brdr-radius card-animate">
                    <div className="card-header  card-header-title ">
                      <h4 className="mb-0 text-theme-red fw-600">
                        Compliance Management
                      </h4>
                    </div>
                    <div className="card-body pb-4 mb-2">
                      <div className="row mb-2">
                        <div className="col-auto ms-auto">
                          <div className="form-select-new">
                            <select
                              className="form-select form-select-sm"
                              aria-label="Default select example"
                            >
                              <option>Select Items</option>
                              <option selected value="1">
                                Annual Competency
                              </option>
                              <option value="2">
                                Annual Health Assessment
                              </option>
                              <option value="2">Initial competency</option>
                              <option value="2">Pre-employment Physical</option>
                              <option value="2">
                                Professional License Verification
                              </option>
                              <option value="2">Quantiferon</option>
                              <option value="2">Rubella MMR</option>
                              <option value="2">TB Screen</option>
                              <option value="2">
                                Weekly Supervision Visit
                              </option>
                            </select>
                          </div>
                        </div>
                      </div>
                      {/* <canvas id="compliance_chart"></canv<as> */}
                      <ComplianceChart />
                    </div>
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="card card-height-100 brdr-radius card-animate">
                    <div className="card-header  card-header-title ">
                      <h4 className="mb-0 text-theme-red fw-600">
                        Compliance By Coordinator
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
                              <option>Select Coordinator</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      {/* <canvas id="ts_barChart_12"></canvas> */}
                      <ComplianceCoordinatorChart />
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-xl-6">
                  <div className="card card-height-100 brdr-radius card-animate">
                    <div className="card-header card-header-title">
                      <div className="row">
                        <div className="col">
                          <h4 className="mb-0  text-theme-red fw-600">
                            Caregiver with Compliance Overview
                          </h4>
                        </div>
                        <div className="col-auto">
                          <button className="btn btn-success btn-success-new shadow  btn-xs btn-padding ">
                            Export
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="card-body pb-0 ">
                      <div className="row">
                        <table className="table table-borderless table-notification-height table-compliance-caregiverOverview">
                          <thead>
                            <tr>
                              <th>Caregiver Name</th>
                              <th>Code</th>
                              <th>Item</th>
                              <th className="text-center">Due Date</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="timesheet-discipline-green">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2"></i>
                                Pam Pink
                              </td>
                              <td className=" py-2 text-muted">1234</td>
                              <td className="text-start py-2 text-muted">
                                Annual Competency
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2"></i>
                                Sam Red
                              </td>
                              <td className=" py-2 px-1 text-muted">3456</td>
                              <td className="text-start py-2 text-muted">
                                Annual Health Assessment
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-danger">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2"></i>
                                Susan Black
                              </td>
                              <td className=" py-2 text-muted">8910</td>
                              <td className="text-start py-2 text-muted">
                                Initial competency
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2"></i>
                                Luke Berry
                              </td>
                              <td className="py-2 text-muted">3456</td>
                              <td className="text-start py-2 text-muted">
                                Pre-employment Physical
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-info">
                              <td className="py-2 px-1 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-info align-middle me-2"></i>{" "}
                                Victor Cameron
                              </td>
                              <td className=" py-2 text-muted">8910</td>
                              <td className="text-start py-2 text-muted">
                                Professional License Verification
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2"></i>
                                Luke Berry
                              </td>
                              <td className=" py-2 text-muted">3456</td>
                              <td className="text-start py-2 text-muted">
                                Quantiferon
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-green">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2"></i>
                                Pam Pink
                              </td>
                              <td className=" py-2 text-muted">1234</td>
                              <td className="text-start py-2 text-muted">
                                Rubella MMR
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2"></i>
                                Sam Red
                              </td>
                              <td className=" py-2 text-muted">3456</td>
                              <td className="text-start py-2 text-muted">
                                TB Screen
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-danger">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2"></i>
                                Susan Black
                              </td>
                              <td className=" py-2 text-muted">8910</td>
                              <td className="text-start py-2 text-muted">
                                Weekly Supervision Visit
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-warning">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2"></i>
                                Luke Berry
                              </td>
                              <td className=" py-2 text-muted">3456</td>
                              <td className="text-start py-2 text-muted">
                                Annual Competency
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                            <tr className="timesheet-discipline-info">
                              <td className="py-2 px-1 fw-medium">
                                <i className="ri-checkbox-blank-circle-fill text-info align-middle me-2"></i>
                                Victor Cameron
                              </td>
                              <td className=" py-2 text-muted">8910</td>
                              <td className="text-start py-2 text-muted">
                                Annual Health Assessment
                              </td>
                              <td className="text-center py-2 text-muted">
                                03/12/2022
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xl-6">
                  <div className="card card-recent-activity card-height-100 brdr-radius">
                    <div className="card-header  card-header-title    d-flex justify-content-between align-items-center">
                      <h4 className="card-title mb-0 text-theme-red fw-600">
                        Recent Activity
                      </h4>
                      <div className="form-select-new">
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option selected="">Today</option>
                          <option value="1">Latest</option>
                          <option value="2">Oldest</option>
                        </select>
                      </div>
                    </div>
                    <div
                      className="card-body loadmore-content pb-0 pt-3 list-grid-area dlab-scroll recent-activity-wrapper"
                      id="RecentActivityContent"
                    >
                      <h4 className="mb-3">Today</h4>
                      <div className="">
                        <div className="d-flex recent-activity">
                          <span className="me-3 activity">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                            >
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#0a91d5"
                              ></circle>
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/cargiver-chat.png"
                                className="rounded-circle avatar-xs"
                                alt=""
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                Caregiver James Smith (9090) submitted his
                                annual health assessment{" "}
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
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                            >
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#e7683a"
                              ></circle>
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/users/avatar-1.jpg"
                                className="rounded-circle avatar-xs"
                                alt=""
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                Alice Black Pushed James Smith (9090) Annual
                                Eval to HHA Exchange{" "}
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
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                            >
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#04a4a8"
                              ></circle>
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/cargiver-chat.png"
                                className="rounded-circle avatar-xs"
                                alt=""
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
                        <div className="d-flex recent-activity">
                          <span className="me-3 activity">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                            >
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#ad4012"
                              ></circle>
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/users/avatar-1.jpg"
                                className="rounded-circle avatar-xs"
                                alt=""
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                Caregiver Joe Brown Flu Vaccine is 3 months
                                Overdue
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
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                            >
                              <circle
                                cx="8.5"
                                cy="8.5"
                                r="8.5"
                                fill="#baa713"
                              ></circle>
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx ">
                            <div className="icon-img-bx">
                              <img
                                src="/src/assets/images/users/avatar-1.jpg"
                                className="rounded-circle avatar-xs"
                                alt=""
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                General caregiver was sent to the staff{" "}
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
        {/*  end main content */}
      </div>
    </>
  );
}
