import React from "react";
import avatar from "../../../assets/images/cargiver-chat.png";
import CaregiverRewardSystemTopnav from "./CaregiverRewardSystemTopnav";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function CaregiverRewardSystem() {
  const recentActivities = [
    {
      id: 1,
      name: "James Smith",
      code: "1010",
      action: "Referred a friend",
      time: "8 min ago",
      color: "#0a91d5",
    },
    {
      id: 2,
      name: "Henry Alan",
      code: "1010",
      action: "earned 100 points for completing Inservice in time",
      time: "8 min ago",
      color: "#0a91d5",
    },
    {
      id: 3,
      name: "Alice Smith",
      code: "1012",
      action: "took a weekend shift and earned 100 points",
      time: "8 min ago",
      color: "#04a4a8",
    },
    {
      id: 4,
      name: "Josh Brown",
      code: "1234",
      action: "had 100% EVV the whole week",
      time: "8 min ago",
      color: "#ad4012",
    },
  ];

  const caregivers = [
    { name: "Pam Pink", code: "#POQK563289", points: 1290, status: "success" },
    { name: "Sam Red", code: "#UJNK563289", points: 2240, status: "warning" },
    {
      name: "Susan Black",
      code: "#QWEK563289",
      points: 1890,
      status: "danger",
    },
    {
      name: "Luke Berry",
      code: "#ERTK563288",
      points: 1790,
      status: "warning",
    },
    {
      name: "Victor Cameron",
      code: "#CVFK563289",
      points: 1500,
      status: "info",
    },
    {
      name: "Luke Berry",
      code: "#YUOK563289",
      points: 1630,
      status: "warning",
    },
    { name: "Pam Pink", code: "#EDCK563289", points: 1960, status: "success" },
    { name: "Sam Red", code: "#RGB563289", points: 1500, status: "warning" },
  ];

  return (
    <>
    <UseTitle formattedTitle="Dashboard | Caregiver Rewards System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="card-body p-0 mt-3">
              <div className="row row-cols-xxl-3 row-cols-md-3 row-cols-1 g-2">
                <div className="col">
                  <div className="card card-animate bg-success-new card-height-100">
                    <div className="card-body d-flex flex-column">
                      <div className="d-flex align-items-center">
                        <div className="flex-grow-1 overflow-hidden">
                          <h4 className="fw-medium text-white text-truncate mb-0">
                            Total Caregivers
                          </h4>
                        </div>
                      </div>
                      <div className="d-flex align-items-end justify-content-between mt-auto ">
                        <div>
                          <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                            <span data-target>500</span>
                          </h4>
                        </div>
                        <div className="avatar-sm flex-shrink-0">
                          <span className="avatar-title bg-white  rounded fs-3">
                            <i className="ri-nurse-line bx-add-to-queue text-dark" />
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                </div>
                <div className="col">
                  <div className="card card-animate bg-info-new card-height-100">
                    <div className="card-body">
                      <div className="d-flex align-items-center">
                        <div className="flex-grow-1 overflow-hidden">
                          <h4 className=" fw-medium text-white mb-0">
                            Total Patient Referrals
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
                          <p className="mb-0 text-white">240</p>
                        </div>
                      </div>
                      {/* end */}
                      <div className="d-flex mb-2">
                        <div className="flex-grow-1">
                          <p className="text-truncate text-white fs-14 mb-0">
                            Last 30 Days{" "}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          <p className="mb-0 text-white">100</p>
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
                          <p className="mb-0 text-white">190</p>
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
                          <h4 className=" fw-medium text-white mb-0">
                            Total Caregiver Referrals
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
                          <p className="mb-0 text-white">200</p>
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
                          <p className="mb-0 text-white">100</p>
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
                          <p className="mb-0 text-white">150</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="row mb-4">
              <div className="col-xl-6">
                <div className="card card-height-100 brdr-radius card-animate">
                  <div className="card-header card-header-title pb-3 pt-3">
                    <div className="row align-items-center">
                      <div className="col">
                        <h4 className="mb-0  text-theme-red fw-600">
                          Caregivers with the Highest Points{" "}
                        </h4>
                      </div>
                      <div className="col-auto">
                        <button className="btn btn-success btn-success-new shadow ft-13  btn-xs btn-padding ">
                          Export
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="card-body pb-0">
                    <div className="row">
                      <table className="table table-borderless table-notification-height table-compliance-caregiverOverview">
                        <thead>
                          <tr>
                            <th>Caregiver Name</th>
                            <th>Caregiver Code</th>
                            <th className="text-center">Caregiver Points</th>
                          </tr>
                        </thead>
                        <tbody>
                          {caregivers.map((caregiver, index) => (
                            <tr
                              key={index}
                              className={`timesheet-discipline-${caregiver.status}`}
                            >
                              <td className="py-2 ps-3 fw-medium">
                                <i
                                  className={`ri-checkbox-blank-circle-fill text-${caregiver.status} align-middle me-2`}
                                />
                                {caregiver.name}
                              </td>
                              <td className="py-2 text-muted">
                                {caregiver.code}
                              </td>
                              <td className="text-end py-2 pe-4 text-muted">
                                {caregiver.points}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-6">
                <div className="card card-recent-activity card-height-100 brdr-radius">
                  <div className="card-header d-flex justify-content-between align-items-center pb-3 pt-3">
                    <h4 className="card-title mb-0 text-theme-red">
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
                  <div className="card-body loadmore-content pb-0 pt-3 list-grid-area dlab-scroll recent-activity-wrapper">
                    <div className="card-body pb-0 pt-3">
                      {recentActivities.map((activity) => (
                        <div
                          key={activity.id}
                          className="d-flex recent-activity"
                        >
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
                                fill={activity.color}
                              />
                            </svg>
                          </span>
                          <div className="d-flex align-items-center list-item-bx">
                            <div className="icon-img-bx">
                              <img
                                src={avatar}
                                className="rounded-circle avatar-xs"
                                alt="avatar"
                              />
                            </div>
                            <div className="ms-3 w-100 d-flex justify-content-between">
                              <h6 className="mb-0 ft-14">
                                {activity.name} ({activity.code}){" "}
                                {activity.action}
                              </h6>
                              <p className="mb-0 text-muted recent-message-tb">
                                {activity.time}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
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
