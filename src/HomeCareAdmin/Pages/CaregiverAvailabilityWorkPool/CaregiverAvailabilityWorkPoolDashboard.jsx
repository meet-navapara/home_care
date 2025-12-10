import avatar from "../../../assets/images/cargiver-chat.png";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function CaregiverAvailabilityWorkPool() {
  return (
    <>
    <UseTitle formattedTitle="Dashboard | Caregiver Availability Work Pool" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-3">
              <div className="col-12">
                <div className="card-body p-0">
                  <div className="row row-cols-xxl-4 row-cols-md-3 row-cols-1 g-2">
                    <div className="col">
                      <div className="card card-animate bg-info-new mb-3">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white text-truncate mb-0">
                                Total Pools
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
                                <i className="bx bx-windows text-dark text-dark" />
                              </span>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col">
                      <div className="card card-animate bg-success-new mb-3">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white text-truncate mb-0">
                                Last 7 Days Blasts
                              </h4>
                            </div>
                          </div>
                          <div className="d-flex align-items-end justify-content-between mt-4">
                            <div>
                              <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                <span>245</span>
                              </h4>
                            </div>
                            <div className="avatar-sm flex-shrink-0">
                              <span className="avatar-title bg-white  rounded fs-3">
                                <i className="bx bxs-calendar text-dark" />
                              </span>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col">
                      <div className="card card-animate bg-warning-new mb-3">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white text-truncate mb-0">
                                Last 30 Days Blasts{" "}
                              </h4>
                            </div>
                          </div>
                          <div className="d-flex align-items-end justify-content-between mt-4">
                            <div>
                              <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                <span>220</span>
                              </h4>
                            </div>
                            <div className="avatar-sm flex-shrink-0">
                              <span className="avatar-title bg-white rounded fs-3">
                                <i className="bx bxs-report text-dark" />
                              </span>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col">
                      <div className="card card-animate bg-primary-new mb-3">
                        <div className="card-body">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className=" fw-medium text-white text-truncate mb-0">
                                Last 90 Days Blasts{" "}
                              </h4>
                            </div>
                          </div>
                          <div className="d-flex align-items-end justify-content-between mt-4">
                            <div>
                              <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                                <span>148</span>
                              </h4>
                            </div>
                            <div className="avatar-sm flex-shrink-0">
                              <span className="avatar-title bg-white rounded fs-3">
                                <i className="bx bxs-message-dots text-dark" />
                              </span>
                            </div>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                    </div>
                    {/* end col */}
                    {/* end col */}
                  </div>
                  {/* end row */}
                </div>
                {/* end card body */}
              </div>
              {/* end col */}
            </div>
            <div className="row">
              <div className="col-xl-6">
                <div className="card brdr-radius card-animate ">
                  <div className="card-header card-header-title">
                    <div className="row">
                      <div className="col-auto">
                        <h4 className="mb-0 text-theme-red fw-600">
                          Total Blasts{" "}
                        </h4>
                      </div>
                      <div className="col-auto ms-auto">
                        <div className="form-select-new">
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select Pool</option>
                            <option selected value={1}>
                              Caregivers who haven’t worked in Last 3 Weeks
                            </option>
                            <option value={2}>
                              Caregivers who worked less than 24 hours last week{" "}
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-body bg-white">
                    <div className="mt-0">
                      <table className="mb-0 table table-striped table-bordered table-responsive-sm table-sm table-height-350">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>Caregiver Name</th>
                            <th className="text-end pe-3">Caregiver Code</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>James Anderson</td>
                            <td className="text-end pe-3">4234</td>
                          </tr>
                          <tr>
                            <td>William Thompson</td>
                            <td className="text-end pe-3">3456</td>
                          </tr>
                          <tr>
                            <td>Robert Johnson</td>
                            <td className="text-end pe-3">5234</td>
                          </tr>
                          <tr>
                            <td>Charles Miller</td>
                            <td className="text-end pe-3">3456</td>
                          </tr>
                          <tr>
                            <td>Thomas Wilson</td>
                            <td className="text-end pe-3">6234</td>
                          </tr>
                          <tr>
                            <td>Henry Taylor</td>
                            <td className="text-end pe-3">8456</td>
                          </tr>
                          <tr>
                            <td>Joseph Davis</td>
                            <td className="text-end pe-3">9234</td>
                          </tr>
                          <tr>
                            <td>Edward White</td>
                            <td className="text-end pe-3">3456</td>
                          </tr>
                          <tr>
                            <td>Samuel Harris</td>
                            <td className="text-end pe-3">6234</td>
                          </tr>
                          <tr>
                            <td>Liam Parker</td>
                            <td className="text-end pe-3">8456</td>
                          </tr>
                          <tr>
                            <td>Noah Bennett</td>
                            <td className="text-end pe-3">9234</td>
                          </tr>
                          <tr>
                            <td>Mason Carter</td>
                            <td className="text-end pe-3">3456</td>
                          </tr>
                          <tr>
                            <td>Noah Bennett</td>
                            <td className="text-end pe-3">9234</td>
                          </tr>
                          <tr>
                            <td>Mason Carter</td>
                            <td className="text-end pe-3">3456</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    {/* end */}
                  </div>
                  {/* end card body */}
                </div>
              </div>
              {/*Timesheet Blast */}
              <div className="col-xl-6">
                <div className="card card-height-100 brdr-radius card-animate ">
                  <div className="card-header card-header-title">
                    <div className="row">
                      <div className="col-auto">
                        <h4 className="mb-0  text-theme-red fw-600">
                          Blast Log{" "}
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
                    <div className="height-350">
                      <table className="table table-borderless">
                        <thead>
                          <tr>
                            <th>Caregiver Name</th>
                            <th className="text-center">Caregiver Code</th>
                            <th className="text-center">Status</th>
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
                              <span className="badge rounded-pill bg-success-new fw-normal fs-12">
                                Sent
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
                              <span className="badge rounded-pill bg-danger fw-normal fs-12">
                                Failed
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
                              <span className="badge rounded-pill bg-success-new fw-normal fs-12">
                                Sent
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
                              <span className="badge rounded-pill bg-success-new fw-normal fs-12">
                                Sent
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
                              <span className="badge rounded-pill bg-danger fw-normal fs-12">
                                Failed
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
                              <span className="badge rounded-pill bg-danger fw-normal fs-12">
                                Failed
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
                              <span className="badge rounded-pill bg-success-new fw-normal fs-12">
                                Sent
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
                              <span className="badge rounded-pill bg-danger fw-normal fs-12">
                                Failed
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
                              <span className="badge rounded-pill bg-danger fw-normal fs-12">
                                Failed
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
              {/*Compliance Blast*/}
              <div className="col-xl-12">
                <div className="card card-recent-activity card-height-100 brdr-radius">
                  <div className="card-header  card-header-title    d-flex justify-content-between align-items-center">
                    <h4 className="mb-0 text-theme-red fw-600">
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
                    className="card-body loadmore-content pb-0 pt-3 list-grid-area dlab-scroll height370 recent-activity-wrapper"
                    id="RecentActivityContent"
                  >
                    <h4 className="mt-2 mb-3">Today</h4>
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
                            src={avatar}
                            className="rounded-circle avatar-xs"
                            alt="true"
                          />
                        </div>
                        <div className="ms-3 w-100 d-flex justify-content-between">
                          <h6 className="mb-0 ft-14">
                            You received a new message from Caregiver James
                            Smith (9090){" "}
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
                            src={avatar}
                            className="rounded-circle avatar-xs"
                            alt="true"
                          />
                        </div>
                        <div className="ms-3 w-100 d-flex justify-content-between">
                          <h6 className="mb-0 ft-14">
                            Compliance Blast sent to 100 caregivers whose annual
                            health assessments are due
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
                            src={avatar}
                            className="rounded-circle avatar-xs"
                            alt="true"
                          />
                        </div>
                        <div className="ms-3 w-100 d-flex justify-content-between">
                          <h6 className="mb-0 ft-14">
                            Timesheet Blast sent to 250 Caregivers who need
                            timesheets for last week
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
                          <circle cx="8.5" cy="8.5" r="8.5" fill="#ad4012" />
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
                            Timesheet Blast sent to 250 Caregivers who need
                            timesheets for last week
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
                            src={avatar}
                            className="rounded-circle avatar-xs"
                            alt="true"
                          />
                        </div>
                        <div className="ms-3 w-100 d-flex justify-content-between">
                          <h6 className="mb-0 ft-14">
                            General caregiver blast was sent to the staff{" "}
                          </h6>
                          <p className="mb-0 text-muted recent-message-tb">
                            8 min ago
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer border-0 text-end pt-0">
                    <button className="btn btn-primary btn-primary-new shadow merge_ticket ft-14 btn-padding">
                      View More
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* container-fluid */}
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
    </>
  );
}
