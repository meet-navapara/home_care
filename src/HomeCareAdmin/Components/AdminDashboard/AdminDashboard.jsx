import React from "react";
import {
  AIAgent,
  AILeadsProspector,
  CaregiverAvailabilityWorkPool,
  ComplianceManagement,
  IncidentTracking,
  InserviceSystem,
  MultiLingualCallBlast,
  OfficePTOSystem,
  SurveySystem,
} from "../../../Chart/Chart";
import TicketingSystemImg from "../../../assets/images/55.png";
import CNSImg from "../../../assets/images/Communication-Notification-System.png";

export default function Dashboard() {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row justify-content-center mt-2">
              <div className="col-lg-10 col-sm-10">
                <div className="text-center">
                  <h2 className="mb-0 display-9 fw-semibold text-[25px] lh-base">
                    Welcome{" "}
                    <span className="text-[#9c1510]">ABC Home Care</span>
                  </h2>
                  <br />
                </div>
              </div>
            </div>
            <div className="row dash-nft">
              <div className="col-xxl-12">
                <div className="row">
                  <div className="col-xl-4 col-md-6">
                    <div className="card card-height-100 brdr-radius card-animate ">
                      <div className="card-header card-header-title">
                        <h4 className="mb-0 text-theme-red fw-600">
                          Ticketing System
                        </h4>
                      </div>
                      <div className="card-body">
                        <div className="row align-items-center">
                          <div className="col-6">
                            <h6 className="text-muted text-uppercase fw-semibold text-truncate fs-12 mb-3">
                              Total Tickets
                            </h6>
                            <h4 className="mb-0">900</h4>
                            <p className="mb-0 mt-2 text-muted">
                              <span className="badge bg-success-subtle text-success mb-0">
                                {" "}
                                <i className="ri-arrow-up-line align-middle" />{" "}
                                15.72 %
                              </span>{" "}
                              vs. previous month
                            </p>
                          </div>
                          <div className="col-6">
                            <div className="text-center">
                              <img
                                src={TicketingSystemImg}
                                className="img-fluid"
                                alt
                              />
                            </div>
                          </div>
                        </div>
                        <hr className="mb-3" />
                        <div>
                          <div className="row align-items-center">
                            <div className="col">
                              <label className="mb-0 d-block" htmlFor="date1">
                                Date Range
                              </label>
                            </div>
                            <div className="col">
                              <fieldset className="form-group mb-0 ms-auto">
                                <input
                                  className="input-date-new"
                                  type="text"
                                  name="daterange"
                                  defaultValue="11/10/2024 - 01/15/2030"
                                />
                              </fieldset>
                            </div>
                          </div>
                        </div>
                        <div className="mt-0 pt-2 table-responsive ">
                          <table className="table-height mb-0 table table-striped table-bordered table-responsive-sm table-sm table-ivr-call">
                            <thead className="table-light">
                              <tr className="bg-green">
                                <th>Category</th>
                                <th>New</th>
                                <th>In-Progress</th>
                                <th>Completed</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>HR</td>
                                <td className="text-end pe-2">200</td>
                                <td className="text-end pe-2">100</td>
                                <td className="text-end pe-2">300</td>
                              </tr>
                              <tr>
                                <td>Payroll</td>
                                <td className="text-end pe-2">100</td>
                                <td className="text-end pe-2">150</td>
                                <td className="text-end pe-2">100</td>
                              </tr>
                              <tr>
                                <td>Timesheet</td>
                                <td className="text-end pe-2">125</td>
                                <td className="text-end pe-2">130</td>
                                <td className="text-end pe-2">200</td>
                              </tr>
                              <tr>
                                <td>Recruitment</td>
                                <td className="text-end pe-2">70</td>
                                <td className="text-end pe-2">100</td>
                                <td className="text-end pe-2">300</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <ComplianceManagement />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="card card-height-100 brdr-radius card-animate ">
                      <div className="card-header card-header-title">
                        <h4 className="mb-0 text-theme-red fw-600">
                          Notification System
                        </h4>
                      </div>
                      <div className="card-body">
                        <div className="row align-items-center">
                          <div className="col-6">
                            <div className="text-center">
                              <img
                                src={CNSImg}
                                className="img-fluid"
                                alt
                              />
                            </div>
                          </div>
                          <div className="col-6">
                            <h6 className="text-muted text-uppercase fw-semibold text-truncate fs-12 mb-3">
                              Total Notifications
                            </h6>
                            <h4 className="mb-0">900</h4>
                            <p className="mb-0 mt-2 text-muted">
                              <span className="badge bg-success-subtle text-success mb-0">
                                {" "}
                                <i className="ri-arrow-up-line align-middle" />{" "}
                                15.72 %
                              </span>{" "}
                              vs. previous month
                            </p>
                          </div>
                        </div>
                        <hr className="mb-3 mt-1" />
                        <div className="mt-1">
                          <div className="row align-items-center">
                            <div className="col">
                              <label className="mb-0 d-block" htmlFor="date1">
                                Date Range
                              </label>
                            </div>
                            <div className="col">
                              <fieldset className="form-group mb-0 ms-auto">
                                <input
                                  className="input-date-new"
                                  type="text"
                                  name="daterange"
                                  defaultValue="11/10/2024 - 01/15/2030"
                                />
                              </fieldset>
                            </div>
                          </div>
                        </div>
                        <div className="mb-2 d-flex justify-content-between align-items-center"></div>
                        <div className="mt-0 pt-2 table-responsive table-responsive-sm">
                          <table className="table-height mb-0 table table-striped table-bordered  table-sm table-ivr-call">
                            <thead className="table-light">
                              <tr className="bg-green">
                                <th></th>
                                <th>Last 7 Days</th>
                                <th>Last 30 Days </th>
                                <th>Last 90 Days</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>EVV</td>
                                <td className="text-end pe-2">200</td>
                                <td className="text-end pe-2">100</td>
                                <td className="text-end pe-2">300</td>
                              </tr>
                              <tr>
                                <td>Old Timesheet</td>
                                <td className="text-end pe-2">100</td>
                                <td className="text-end pe-2">150</td>
                                <td className="text-end pe-2">100</td>
                              </tr>
                              <tr>
                                <td>Compliance </td>
                                <td className="text-end pe-2">125</td>
                                <td className="text-end pe-2">130</td>
                                <td className="text-end pe-2">200</td>
                              </tr>
                              <tr>
                                <td>Recruitment</td>
                                <td className="text-end pe-2">70</td>
                                <td className="text-end pe-2">100</td>
                                <td className="text-end pe-2">300</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <MultiLingualCallBlast />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <OfficePTOSystem />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <SurveySystem />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="card card-height-100 brdr-radius card-animate ">
                      <div className="card-header card-header-title">
                        <h4 className="mb-0 text-theme-red fw-600">
                          Timesheet Management
                        </h4>
                      </div>
                      <div className="card-body">
                        <div className="row">
                          <div className="col-auto ms-auto ">
                            <div className="form-select-new">
                              <select
                                className="form-select form-select-sm"
                                aria-label="Default select example"
                              >
                                <option>Select Days</option>
                                <option selected value={1}>
                                  Last 7 Days
                                </option>
                                <option value={2}>Last 30 Days</option>
                                <option value={3}>Last 90 Days</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="d-flex justify-content-center align-items-center mb-4">
                            <h2 className="me-3 ff-secondary mb-0">317</h2>
                            <div>
                              <p className="text-muted mb-0">Total Timesheet</p>
                              <p className="text-success fw-medium mb-0">
                                <span className="badge bg-success-subtle text-success p-1 rounded-circle">
                                  <i className="ri-arrow-right-up-line" />
                                </span>{" "}
                                +3 New
                              </p>
                            </div>
                          </div>
                          <div className="d-flex justify-content-between border-bottom border-bottom-dashed py-2">
                            <p className="fw-medium mb-0">
                              <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                              Timesheet Sent
                            </p>
                            <div>
                              <span className="text-muted pe-3">125</span>
                            </div>
                          </div>
                          <div className="d-flex justify-content-between border-bottom border-bottom-dashed py-2">
                            <p className="fw-medium mb-0">
                              <i className="ri-checkbox-blank-circle-fill text-primary align-middle me-2" />
                              Timesheet Recieved
                            </p>
                            <div>
                              <span className="text-muted pe-3">42</span>
                            </div>
                          </div>
                          <div className="d-flex justify-content-between border-bottom border-bottom-dashed py-2">
                            <p className="fw-medium mb-0">
                              <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                              Timesheets Completed (Pushed to HHA){" "}
                            </p>
                            <div>
                              <span className="text-muted pe-3">150</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <AILeadsProspector />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <AIAgent />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="card card-height-100 brdr-radius card-animate ">
                      <div className="card-header card-header-title">
                        <h4 className="mb-0  text-theme-red fw-600">
                          Recruiting Onboarding System
                        </h4>
                      </div>
                      <div className="card-body">
                        <div className="row">
                          <div className="col-auto ms-auto ">
                            <div className="form-select-new">
                              <select
                                className="form-select form-select-sm"
                                aria-label="Default select example"
                              >
                                <option>Select Days</option>
                                <option selected value={1}>
                                  7 Days
                                </option>
                                <option value={2}>30 Days</option>
                                <option value={3}>90 Days</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div
                          id="prjects-status"
                          data-colors='["--vz-success", "--vz-primary", "--vz-warning", "--vz-danger"]'
                          className="apex-charts"
                          dir="ltr"
                        />
                        <div className="mt-3">
                          <div className="d-flex justify-content-center align-items-center mb-4">
                            <h2 className="me-3 ff-secondary mb-0">305</h2>
                            <div>
                              <p className="text-muted mb-0">
                                Total Recruting System
                              </p>
                              <p className="text-success fw-medium mb-0">
                                <span className="badge bg-success-subtle text-success p-1 rounded-circle">
                                  <i className="ri-arrow-right-up-line" />
                                </span>{" "}
                                +3 New
                              </p>
                            </div>
                          </div>
                          <div className="mt-0 pt-2">
                            <table className="table-height mb-0 table table-striped table-bordered table-responsive-sm table-sm table-ivr-call">
                              <thead className="table-light">
                                <tr className="bg-green">
                                  <th />
                                  <th className="text-end pe-3">Leads </th>
                                  <th width="35%" className="text-end pe-3">
                                    Applicants
                                  </th>
                                  <th className="text-end pe-3">Hired </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>
                                    <p className="fw-medium mb-0">
                                      <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                                      HHA
                                    </p>
                                  </td>
                                  <td className="text-end pe-2">125</td>
                                  <td className="text-end pe-2">140</td>
                                  <td className="text-end pe-2">126</td>
                                </tr>
                                <tr>
                                  <td>
                                    <p className="fw-medium mb-0">
                                      <i className="ri-checkbox-blank-circle-fill text-primary align-middle me-2" />
                                      RN
                                    </p>
                                  </td>
                                  <td className="text-end pe-2">210</td>
                                  <td className="text-end pe-2">165</td>
                                  <td className="text-end pe-2">125</td>
                                </tr>
                                <tr>
                                  <td>
                                    <p className="fw-medium mb-0">
                                      <i className="ri-checkbox-blank-circle-fill text-warning align-middle me-2" />
                                      PCA
                                    </p>
                                  </td>
                                  <td className="text-end pe-2">110</td>
                                  <td className="text-end pe-2">210</td>
                                  <td className="text-end pe-2">320</td>
                                </tr>
                                <tr>
                                  <td>
                                    <p className="fw-medium mb-0">
                                      <i className="ri-checkbox-blank-circle-fill text-danger align-middle me-2" />
                                      PA
                                    </p>
                                  </td>
                                  <td className="text-end pe-2">170</td>
                                  <td className="text-end pe-2">156</td>
                                  <td className="text-end pe-2">185</td>
                                </tr>
                                <tr>
                                  <td>
                                    <p className="fw-medium mb-0">
                                      <i className="ri-checkbox-blank-circle-fill text-info align-middle me-2" />
                                      LPN
                                    </p>
                                  </td>
                                  <td className="text-end pe-2">202</td>
                                  <td className="text-end pe-2">245</td>
                                  <td className="text-end pe-2">190</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <InserviceSystem />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <CaregiverAvailabilityWorkPool />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <IncidentTracking />
                  </div>
                  <div className="col-xl-4 col-md-6">
                    <div className="card card-height-100 brdr-radius card-animate ">
                      <div className="card-header card-header-title">
                        <h4 className="mb-0 text-theme-red fw-600">
                          Caregiver Rewards System{" "}
                        </h4>
                      </div>
                      <div className="card-body">
                        <div className="row align-items-center">
                          <div className="col-6 mt-2">
                            <h5 className="lh-base">Top Caregivers </h5>
                          </div>
                          <div className="col-6 ms-auto ">
                            <div className="form-select-new">
                              <select
                                className="form-select form-select-sm"
                                aria-label="Default select example"
                              >
                                <option>Select Category</option>
                                <option selected value={1}>
                                  EVV
                                </option>
                                <option value={2}>Compliance</option>
                                <option value={3}>Inservice</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div className="mt-0 pt-2">
                          <table className="table-height mb-0 table table-striped table-bordered table-responsive-sm table-sm table-ivr-call">
                            <thead className="table-light">
                              <tr className="bg-green">
                                <th>Caregiver Name</th>
                                <th>Caregiver Code</th>
                                <th className="text-end pe-3">Points</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>John Doe</td>
                                <td className="text-end pe-3">4234</td>
                                <td className="text-end pe-3">100</td>
                              </tr>
                              <tr>
                                <td>Sam black</td>
                                <td className="text-end pe-3">3456</td>
                                <td className="text-end pe-3">200</td>
                              </tr>
                              <tr>
                                <td>John Doe</td>
                                <td className="text-end pe-3">5234</td>
                                <td className="text-end pe-3">100</td>
                              </tr>
                              <tr>
                                <td>Sam black</td>
                                <td className="text-end pe-3">3456</td>
                                <td className="text-end pe-3">200</td>
                              </tr>
                              <tr>
                                <td>John Doe</td>
                                <td className="text-end pe-3">6234</td>
                                <td className="text-end pe-3">100</td>
                              </tr>
                              <tr>
                                <td>Sam black</td>
                                <td className="text-end pe-3">8456</td>
                                <td className="text-end pe-3">200</td>
                              </tr>
                              <tr>
                                <td>John Doe</td>
                                <td className="text-end pe-3">9234</td>
                                <td className="text-end pe-3">100</td>
                              </tr>
                              <tr>
                                <td>Sam black</td>
                                <td className="text-end pe-3">3456</td>
                                <td className="text-end pe-3">200</td>
                              </tr>
                            </tbody>
                          </table>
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
