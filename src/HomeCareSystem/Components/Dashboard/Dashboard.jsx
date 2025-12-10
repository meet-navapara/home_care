import React from "react";
import { BiSolidUser } from "react-icons/bi";
import {
  RiHomeOfficeLine,
  RiMapPinUserLine,
  RiNurseFill,
} from "react-icons/ri";
import TicketingSystem from "../../../assets/images/agency2.png";
import ComplianceManagement from "../../../assets/images/agency3.png";
import NotificationSystem from "../../../assets/images/agency4.png";
import MultiLingualCallBlast from "../../../assets/images/agency5.png";
import OfficePTOSystem from "../../../assets/images/agency6.png";
import SurveySystem from "../../../assets/images/agency7.png";
import TimesheetManagement from "../../../assets/images/agency8.png";
import AILeadProspector from "../../../assets/images/agency9.png";
import AIAgent from "../../../assets/images/agency10.png";
import RecruitingOnboardingSystem from "../../../assets/images/agency11.png";
import InserviceSystem from "../../../assets/images/agency12.png";
import CaregiverAvailabilityWorkPool from "../../../assets/images/agency13.png";
import IncidentTracking from "../../../assets/images/agency14.png";
import CaregiverRewards from "../../../assets/images/agency15.png";
import Reports from "../../../assets/images/agency16.png";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function Dashboard() {
  return (
    <>
    <UseTitle formattedTitle="Dashboard" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-2">
              <div className="col-xl-12">
                <div>
                  <div className="card-body p-0">
                    <div className="row row-cols-xxl-4 row-cols-md-2 row-cols-1 g-2">
                      <div className="col">
                        <div className="card card-animate bg-success-new mb-2">
                          <div className="card-body">
                            <div className="d-flex align-items-center">
                              <div className="flex-grow-1 overflow-hidden">
                                <h4 className=" text-[1.21875rem] fw-medium text-white text-truncate mb-0">
                                  Total Agencies
                                </h4>
                              </div>
                            </div>
                            <div className="d-flex align-items-end justify-content-between mt-4 ">
                              <div>
                                <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                                  <span data-target>100</span>
                                </h4>
                              </div>
                              <div className="avatar-sm flex-shrink-0">
                                <span className="avatar-title bg-white  rounded fs-3">
                                  <RiHomeOfficeLine className="bx-add-to-queue text-dark" />
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* end card body */}
                        </div>
                      </div>
                      {/* end col */}
                      <div className="col">
                        <div className="card card-animate bg-info-new mb-2">
                          <div className="card-body">
                            <div className="d-flex align-items-center">
                              <div className="flex-grow-1 overflow-hidden">
                                <h4 className="text-[1.21875rem] fw-medium text-white text-truncate mb-0">
                                  Total Users
                                </h4>
                              </div>
                            </div>
                            <div className="d-flex align-items-end justify-content-between mt-4">
                              <div>
                                <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                  <span>200</span>
                                </h4>
                              </div>
                              <div className="avatar-sm flex-shrink-0">
                                <span className="avatar-title bg-white  rounded fs-3">
                                  <RiMapPinUserLine className="bx-windows text-dark" />
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* end card body */}
                        </div>
                      </div>
                      {/* end col */}
                      <div className="col">
                        <div className="card card-animate bg-primary-new mb-2">
                          <div className="card-body">
                            <div className="d-flex align-items-center">
                              <div className="flex-grow-1 overflow-hidden">
                                <h4 className="text-[1.21875rem] fw-medium text-white text-truncate mb-0">
                                  Total Patients{" "}
                                </h4>
                              </div>
                            </div>
                            <div className="d-flex align-items-end justify-content-between mt-4">
                              <div>
                                <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                  <span>300</span>
                                </h4>
                              </div>
                              <div className="avatar-sm flex-shrink-0">
                                <span className="avatar-title bg-white rounded fs-3">
                                  <BiSolidUser className="text-dark" />
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* end card body */}
                        </div>
                      </div>
                      {/* end col */}
                      <div className="col">
                        <div className="card card-animate bg-warning-new mb-2">
                          <div className="card-body">
                            <div className="d-flex align-items-center">
                              <div className="flex-grow-1 overflow-hidden">
                                <h4 className="text-[1.21875rem] fw-medium text-white text-truncate mb-0">
                                  Total Caregivers
                                </h4>
                              </div>
                            </div>
                            <div className="d-flex align-items-end justify-content-between mt-4">
                              <div>
                                <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                  <span>400</span>
                                </h4>
                              </div>
                              <div className="avatar-sm flex-shrink-0">
                                <span className="avatar-title bg-white rounded fs-3">
                                  <RiNurseFill className="text-dark" />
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
            <div className="row mt-2">
              <div className="col-xl-12">
                <div>
                  <div className="card-body p-0">
                    <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1  gap-3">
                      <div className=" flex">
                        <div className="card w-100 mb-1 card-animate  shadow-lg">
                          <div className="card-body py-2 bg-admin-card-dashboard">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Ticketing System
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={TicketingSystem}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* end col */}
                      <div className=" flex">
                        <div className="card mb-1  w-100  card-animate  shadow-lg">
                          <div className="card-body py-2 bg-white ">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Compliance Management
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={ComplianceManagement}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card w-100 mb-1 card-animate  bg-admin-card-dashboard shadow-lg">
                          <div className="card-body py-2">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Notification System
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={NotificationSystem}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate  bg-admin-card-dashboard shadow-lg">
                          <div className="card-body py-2">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Multi-Lingual Call Blast
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={MultiLingualCallBlast}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 bg-white shadow-lg">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Office PTO System
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={OfficePTOSystem}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 bg-admin-card-dashboard shadow-lg">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Survey System
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={SurveySystem}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 bg-white shadow-lg">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Timesheet Management
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={TimesheetManagement}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 shadow-lg bg-admin-card-dashboard">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  AI Lead Prospector
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={AILeadProspector}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 bg-white shadow-lg">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  AI Agent
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={AIAgent}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 shadow-lg bg-admin-card-dashboard">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Recruiting Onboarding System
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={RecruitingOnboardingSystem}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 bg-white shadow-lg">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Inservice System
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4">
                                <div className="text-center">
                                  <img
                                    src={InserviceSystem}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 shadow-lg bg-admin-card-dashboard">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Caregiver Availability Work Pool
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4 ps-4">
                                <div className="text-center">
                                  <img
                                    src={CaregiverAvailabilityWorkPool}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 bg-white shadow-lg">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Incident Tracking
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4 ps-4">
                                <div className="text-center">
                                  <img
                                    src={IncidentTracking}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 shadow-lg bg-admin-card-dashboard">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Caregiver Rewards
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4 ps-4">
                                <div className="text-center">
                                  <img
                                    src={CaregiverRewards}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className=" flex">
                        <div className="card mb-1 w-100 card-animate ">
                          <div className="card-body py-2 bg-white shadow-lg">
                            <div className="row align-items-center">
                              <div className="col-8 ps-2">
                                <h3 className="mb-2 text-dark fw-600 ft-18">
                                  Reports
                                </h3>
                                <div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Agencies
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">100</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Users
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">200</p>
                                    </div>
                                  </div>
                                  <div className="d-flex mb-1">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Patients
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">1000</p>
                                    </div>
                                  </div>
                                  <div className="d-flex">
                                    <div className="flex-grow-1">
                                      <p className="text-truncate fs-14 mb-0">
                                        Total Caregivers
                                      </p>
                                    </div>
                                    <div className="flex-shrink-0">
                                      <p className="mb-0">800</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-4 ps-4">
                                <div className="text-center">
                                  <img
                                    src={Reports}
                                    className="img-fluid"
                                    alt
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* end card */}
              </div>
              {/* end col */}
            </div>
          </div>
          {/* container-fluid */}
        </div>
      </div>
    </>
  );
}
