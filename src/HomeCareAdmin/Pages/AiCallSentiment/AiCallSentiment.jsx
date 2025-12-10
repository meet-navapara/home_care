import React from "react";
import cargiver from "../../../assets/images/cargiver-chat.png";

import {
  AICallSentimentAnalyzerCharts,
  OverallRatingByCategory,
} from "../../../Chart/AICallSentimentAnalyzerCharts";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function AiCallSentiment() {
  const cardData = [
    {
      title: "Total Staff",
      value: 100,
      icon: "ri-group-fill",
      bgColor: "bg-info-new",
    },
    {
      title: "Total Calls",
      stats: [
        { label: "Last 7 Days", value: 100 },
        { label: "Last 30 Days", value: 200 },
        { label: "Last 90 Days", value: 300 },
      ],
      bgColor: "bg-success-new",
    },
    {
      title: "Overall Call Rating for Company",
      stats: [
        { label: "Last 7 Days", value: 100 },
        { label: "Last 30 Days", value: 200 },
        { label: "Last 90 Days", value: 300 },
      ],
      bgColor: "bg-warning-new",
    },
  ];

  const recentActivities = [
    {
      color: "#0a91d5",
      title: "James Smith (coordination) positive call with patient",
      time: "8 min ago",
    },

    {
      color: "#e7683a",
      title: "James Smith (coordination) positive call with patient",
      time: "8 min ago",
    },

    {
      color: "#0a91d5",
      title: "James Smith (coordination) positive call with patient",
      time: "8 min ago",
    },
  ];

  const caregivers = [
    { name: "James Smith", department: "HR", rating: 1 },
    { name: "Robert Brown", department: "NHTD", rating: 4 },
    { name: "Michael Williams", department: "HR", rating: 3 },
  ];

  return (
    <>
      <UseTitle formattedTitle="Dashboard | Ai Call Sentiment Analyzer" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-3">
              <div className="card-body p-0">
                <div className="row row-cols-xxl-3 row-cols-md-3 row-cols-1 g-2">
                  {cardData.map((card, index) => (
                    <div className="col" key={index}>
                      <div
                        className={`card card-animate card-height-100 ${card.bgColor}`}
                      >
                        <div className="card-body d-flex flex-column">
                          <div className="d-flex align-items-center">
                            <div className="flex-grow-1 overflow-hidden">
                              <h4 className="fw-medium text-white text-truncate mb-0">
                                {card.title}
                              </h4>
                            </div>
                          </div>
                          {card.value !== undefined ? (
                            <div className="d-flex align-items-end justify-content-between mt-5">
                              <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                                <span>{card.value}</span>
                              </h4>
                              <div className="avatar-sm flex-shrink-0">
                                <span className="avatar-title bg-white rounded fs-3">
                                  <i className={`${card.icon} text-dark`} />
                                </span>
                              </div>
                            </div>
                          ) : (
                            card.stats.map((stat, idx) => (
                              <div className="d-flex mb-2 mt-3" key={idx}>
                                <div className="flex-grow-1">
                                  <p className="text-truncate text-white fs-14 mb-0">
                                    {stat.label}
                                  </p>
                                </div>
                                <div className="flex-shrink-0">
                                  <p className="mb-0 text-white">
                                    {stat.value}
                                  </p>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="row">
                <AICallSentimentAnalyzerCharts />
                <div className="col-xl-6">
                  <div className="card card-height-100 brdr-radius card-animate">
                    <div className="card-header  card-header-title    d-flex justify-content-between align-items-center">
                      <h4 className="card-title mb-0 fw-600 text-theme-red">
                        Overall Rating By Staff
                      </h4>
                      <div className="form-select-new">
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option selected>Select Sort By</option>
                          <option>Highest to Lowest</option>
                          <option>Lowest to Highest</option>
                        </select>
                      </div>
                    </div>
                    <div className="card-body pb-4 pt-2">
                      <div className="overflow-auto mt-1">
                        <table className="table table-height-260 table-tickets table-bordered table-responsive-sm table-sm mb-0 main-table">
                          <thead>
                            <tr className="bg-green">
                              <th>Name</th>
                              <th>Department</th>
                              <th className="text-center">Overall Rating</th>
                            </tr>
                          </thead>
                          <tbody>
                            {caregivers.map((caregiver, index) => (
                              <tr key={index}>
                                <td>
                                  <a
                                    className="BtnRatingAICall"
                                    data-bs-toggle="modal"
                                    data-bs-target="#caregiverSmsLog"
                                  >
                                    {caregiver.name}
                                  </a>
                                </td>
                                <td>{caregiver.department}</td>
                                <td className="text-end pe-3">
                                  {caregiver.rating}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                <OverallRatingByCategory />
                <div className="col-xl-6">
                  <div className="card card-recent-activity ai-recent-activity card-height-100 brdr-radius">
                    <div className="card-header  card-header-title d-flex justify-content-between align-items-center">
                      <h4 className="card-title mb-0 fw-600 text-theme-red">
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
                      <div>
                        {recentActivities.map((activity, index) => (
                          <div
                            key={index}
                            className="d-flex items-center recent-activity border-bottom mt-3 mb-2 pb-2"
                          >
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
                                  fill={activity.color}
                                />
                              </svg>
                            </span>
                            <div className="d-flex align-items-center list-item-bx">
                              <div className="icon-img-bx">
                                <img
                                  src={cargiver}
                                  className="rounded-circle avatar-xs"
                                  alt=""
                                />
                              </div>
                              <div className="ms-3 w-100 d-flex justify-content-between">
                                <h6 className="mb-0 ft-14">{activity.title}</h6>
                                <p className="mb-0 text-muted recent-message-tb">
                                  {activity.time}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="card-footer border-0 text-end pb-3 pt-0">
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
    </>
  );
}
