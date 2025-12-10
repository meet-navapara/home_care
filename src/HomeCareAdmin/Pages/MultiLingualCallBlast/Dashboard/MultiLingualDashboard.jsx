import React from "react";
import {
  BlastStatusByLanguageChart,
  BlastStatusChart,
} from "../../../../Chart/MultiLingualChart/MultiLingualChart";

export default function MultiLingualDashboard() {
  return (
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
                            Total Blasts{" "}
                          </h4>
                        </div>
                      </div>
                      <div className="d-flex align-items-end justify-content-between mt-4 ">
                        <div>
                          <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                            <span data-target="">100</span>
                          </h4>
                        </div>
                        <div className="avatar-sm flex-shrink-0">
                          <span className="avatar-title bg-white  rounded fs-3">
                            <i className="ri-question-answer-line text-dark"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* <!-- end card body --> */}
                  </div>
                </div>
                <div className="col">
                  <div className="card card-animate bg-success-new card-height-100">
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex align-items-center">
                        <div className="flex-grow-1 overflow-hidden">
                          <h4 className="fw-medium text-white text-truncate mb-0">
                            Last 7 Days{" "}
                          </h4>
                        </div>
                      </div>
                      <div className="d-flex align-items-end justify-content-between mt-4 ">
                        <div>
                          <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                            <span data-target="">300</span>
                          </h4>
                        </div>
                        <div className="avatar-sm flex-shrink-0">
                          <span className="avatar-title bg-white  rounded fs-3">
                            <i className="ri-phone-line text-dark"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* <!-- end card body --> */}
                  </div>
                </div>

                <div className="col">
                  <div className="card card-animate card-height-100 bg-warning-new">
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex align-items-center">
                        <div className="flex-grow-1 overflow-hidden">
                          <h4 className="fw-medium text-white text-truncate mb-0">
                            Last 30 Days{" "}
                          </h4>
                        </div>
                      </div>
                      <div className="d-flex align-items-end justify-content-between mt-4 ">
                        <div>
                          <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                            <span data-target="">550</span>
                          </h4>
                        </div>
                        <div className="avatar-sm flex-shrink-0">
                          <span className="avatar-title bg-white  rounded fs-3">
                            <i className="ri-message-3-line text-dark"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* <!-- end card body --> */}
                  </div>
                </div>

                <div className="col-lg-3">
                  <div className="card card-animate bg-primary-new card-height-100">
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex align-items-center">
                        <div className="flex-grow-1 overflow-hidden">
                          <h4 className="fw-medium text-white text-truncate mb-0">
                            Last 90 Days{" "}
                          </h4>
                        </div>
                      </div>
                      <div className="d-flex align-items-end justify-content-between mt-4 ">
                        <div>
                          <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                            <span data-target="">700</span>
                          </h4>
                        </div>
                        <div className="avatar-sm flex-shrink-0">
                          <span className="avatar-title bg-white  rounded fs-3">
                            <i className="ri-chat-1-line text-dark"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* <!-- end card body --> */}
                  </div>
                </div>
              </div>
            </div>

            {/* <!--second part start--> */}
            <div className="row">
              <div className="col-xl-6">
                <div className="card card-height-100 brdr-radius card-animate">
                  <div className="card-header  card-header-title d-flex align-items-center justify-content-between">
                    <h4 className="mb-0 text-theme-red fw-600">
                      Blast Status By Language{" "}
                    </h4>
                    <div className="form-select-new">
                      <select
                        className="form-select form-select-sm"
                        aria-label="Default select example"
                      >
                        <option>Select Language</option>
                        <option selected>English</option>
                        <option>Spanish</option>
                        <option>Russian</option>
                        <option>Chinese</option>
                        <option>Creole</option>
                      </select>
                    </div>
                  </div>
                  <div className="card-body pb-4 mb-2">
                    {/* <canvas id="blast_status_lang"></canvas> */}
                    <BlastStatusByLanguageChart />
                  </div>
                </div>
              </div>
              <div className="col-xl-6">
                <div className="card card-height-100 brdr-radius card-animate">
                  <div className="card-header  card-header-title d-flex align-items-center justify-content-between">
                    <h4 className="mb-0 text-theme-red fw-600">
                      Blast Status{" "}
                    </h4>
                    <div className="form-select-new">
                      <select
                        className="form-select form-select-sm"
                        aria-label="Default select example"
                      >
                        <option>Select Blast</option>
                        <option selected>Blast Name 1</option>
                        <option>Blast Name 2</option>
                        <option>Blast Name 3</option>
                      </select>
                    </div>
                  </div>
                  <div className="card-body pb-4 mb-4">
                    <div className="row mb-2">
                      <div className="col-auto ms-auto"></div>
                    </div>
                    {/* <canvas id="blast_status"></canvas> */}
                    <BlastStatusChart />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-xl-12">
                  <div className="card card-recent-activity ai-recent-activity card-height-100 brdr-radius">
                    <div className="card-header  card-header-title    d-flex justify-content-between align-items-center">
                      <h4 className="card-title mb-0 fw-600 text-theme-red">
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
                                James Smith (coordination) positive call with
                                patient{" "}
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
                                John Admas ( NHTD) negative call with patient{" "}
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
                                Alice Gray (HR) negative call with insurance
                                company
                              </h6>
                              <p className="mb-0 text-muted recent-message-tb">
                                8 min ago
                              </p>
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

                {/* <!-- container-fluid --> */}
              </div>
            </div>
            {/* <!-- End Page-content --> */}
          </div>
          {/* <!-- end main content--> */}
        </div>
        {/* <!-- end main content--> */}
      </div>
    </div>
  );
}
