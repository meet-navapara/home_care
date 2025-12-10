import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TicketsMetricsData } from "../../../Redux/Thunks/Admin/TicketingSystemThunks";
import { useLocation, useNavigate } from "react-router-dom";

const TicketMetrics = ({ permissions }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const metricsData = useSelector((state) => state?.ticketing?.ticketsMetrics);

  const tabType = location.pathname?.split("/")[3];
  const isMyTickets = location.pathname.includes("/my-tickets");
  const ticketMetricsData = () => {
    dispatch(TicketsMetricsData({ TabType: tabType }));
  };

  useEffect(() => {
    ticketMetricsData();
  }, [tabType]);
  
  const filterByTabs = permissions?.find(
    (permission) => permission?.SystemName === "ticketing.system"
  )?.children;
  

  const filterByPermission = filterByTabs?.map((tab) => tab?.SystemName);
  


  const handleCardClick = (path) => {
    if (isMyTickets) {
      const updatedPath = path.replace(
        "/admin/ticketing-system/tickets",
        "/admin/ticketing-system/my-tickets"
      );
      navigate(updatedPath);
    } else {
      navigate(path);
    }
  };

  return (
    <div className="row mt-3">
      <div className="col-12">
        <div className="card-body p-0">
          <div className="row row-cols-xxl-4 row-cols-md-2 row-cols-1 g-2">
            <div className="col">
              <div className="card card-animate bg-success-new mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className="fw-medium text-white text-truncate mb-0">
                        Total Tickets
                      </h4>
                    </div>
                  </div>
                  <div
                    onClick={() =>
                      handleCardClick(
                        `/admin/ticketing-system/${
                          filterByPermission.includes(
                            "ticketing.system.tickets"
                          )
                            ? "tickets"
                            : "my-tickets"
                        }`
                      )
                    }
                    className="col cursor-pointer"
                  >
                    <div className="d-flex align-items-end justify-content-between mt-4 ">
                      <div>
                        <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                          <span data-target>{metricsData?.totalTickets}</span>
                        </h4>
                      </div>
                      <div className="avatar-sm flex-shrink-0">
                        <span className="avatar-title bg-white  rounded fs-3">
                          <i className="bx bx-add-to-queue text-dark" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col cursor-pointer"
              onClick={() =>
                handleCardClick(
                  `/admin/ticketing-system/${
                    filterByPermission.includes("ticketing.system.tickets")
                      ? "tickets"
                      : "my-tickets"
                  }?Status=1`
                )
              }
            >
              <div className="card card-animate bg-info-new mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className="fw-medium text-white text-truncate mb-0">
                        Open Tickets
                      </h4>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                        <span>{metricsData?.openTickets}</span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white  rounded fs-3">
                        <i className="bx bx-windows text-dark" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col cursor-pointer"
              onClick={() =>
                handleCardClick(
                  `/admin/ticketing-system/${
                    filterByPermission.includes("ticketing.system.tickets")
                      ? "tickets"
                      : "my-tickets"
                  }?Status=3`
                )
              }
            >
              <div className="card card-animate bg-primary-new mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className="fw-medium text-white text-truncate mb-0">
                        Resolved Tickets
                      </h4>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                        <span>{metricsData?.resolvedTickets}</span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white rounded fs-3">
                        <i className="bx bx-check text-dark" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="col cursor-pointer"
              onClick={() =>
                handleCardClick(
                  `/admin/ticketing-system/${
                    filterByPermission.includes("ticketing.system.tickets")
                      ? "tickets"
                      : "my-tickets"
                  }?DaysOpen=7&Status=1`
                )
              }
            >
              <div className="card card-animate bg-warning-new mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className="fw-medium text-white text-truncate mb-0">
                        Open Tickets From Last 7 Days
                      </h4>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                        <span>{metricsData?.openTicketsFromLast7Days}</span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white rounded fs-3">
                        <i className="bx bx-windows text-dark" />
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
  );
};

export default TicketMetrics;
