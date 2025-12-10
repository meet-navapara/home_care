import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DashboardCard } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { Link } from "react-router-dom";

export default function NotificationDashboard() {
  const dispatch = useDispatch();
  const dashboardCardData = useSelector(
    (state) => state?.notification?.Dashboard_Card
  );
  useEffect(() => {
    dispatch(DashboardCard());
  }, []);

  return (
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
                        Total Blasts
                      </h4>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4 ">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                        <span data-target>{dashboardCardData?.TotalBlast}</span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white  rounded fs-3">
                        <i className="bx bx-message text-dark" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card card-animate bg-success-new mb-3">
                <Link to={"/admin/notification-system/caregiver-sms-blast"} className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className=" fw-medium text-white text-truncate mb-0">
                        Total Caregiver Blasts
                      </h4>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                        <span>{dashboardCardData?.CaregiverBlast}</span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white  rounded fs-3">
                        <i className="bx bxs-user text-dark" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            <div className="col">
              <div className="card card-animate bg-warning-new mb-3">
                 <Link to={"/admin/notification-system/compliance-sms-blast"} className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className=" fw-medium text-white text-truncate mb-0">
                        Total Compliance Blasts
                      </h4>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                        <span>{dashboardCardData?.ComplianceBlast}</span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white rounded fs-3">
                        <i className="bx bxs-report text-dark" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            <div className="col">
              <div className="card card-animate bg-primary-new mb-3">
                 <Link to={"/admin/notification-system/timesheet-sms-blast"} className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className=" fw-medium text-white text-truncate mb-0">
                        Total Timesheet Blasts
                      </h4>
                    </div>
                  </div>
                  <div className="d-flex align-items-end justify-content-between mt-4">
                    <div>
                      <h4 className="fs-22 fw-semibold ff-secondary mb-4 text-white">
                        <span>{dashboardCardData?.TimesheetBlast}</span>
                      </h4>
                    </div>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white rounded fs-3">
                        <i className="bx bx-time-five text-dark" />
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
