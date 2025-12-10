import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  GetComplianceDashboard,
  GetDashboardRecentCallActivity,
  GetDashboardUpcomingDeadlines,
} from "../../../../../Redux/Thunks/Admin/AIWorkFlowAgentThunks";
import RecentCallActivity from "./RecentCallActivity";
import UpcomingDeadlines from "./UpcomingDeadlines";
import Loader from "../../../../../Utility/Loader/Loader";
import { get } from "jquery";

export default function Dashboard() {
  const dispatch = useDispatch();
  const getComplianceDashboardData = useSelector(
    (state) => state?.aiWorkflowAgent?.get_compliance_dashboard
  );
  console.log(getComplianceDashboardData);

  const getComplianceDashboardLoading = useSelector(
    (state) => state?.aiWorkflowAgent?.loading?.GetComplianceDashboard
  );

  const {
    get_dashboard_recent_call_activity,
    get_dashboard_upcoming_deadlines,
  } = useSelector((state) => state?.aiWorkflowAgent);
  console.log(get_dashboard_recent_call_activity);
  const getComplianceDashboardFunc = () => {
    dispatch(GetComplianceDashboard());
  };

  useEffect(() => {
    getComplianceDashboardFunc();
  }, []);
  console.log(getComplianceDashboardData);
  const getDashboardRecentCallActivityFunc = (data) => {
    dispatch(GetDashboardRecentCallActivity(data));
  };
  const getDashboardUpcomingDeadlinesFunc = (data) => {
    console.log(data);
    dispatch(GetDashboardUpcomingDeadlines(data));
  };

  useEffect(() => {
    getDashboardUpcomingDeadlinesFunc();
    getDashboardRecentCallActivityFunc();
  }, []);

  return (
    <>
      {getComplianceDashboardLoading ? (
        <div className="relative bg-white w-full h-[50vh]">
          <Loader />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-4  gap-4 pb-4">
            <div className="flex col-span-1 flex-col  p-3 gap-3 bg-success-new rounded shadow-lg  justify-between">
              <h3 className="text-white text-lg font-medium ">
                Total Caregivers
              </h3>
              <div className="flex justify-between items-center">
                <h2 className="fs-22 fw-semibold ff-secondary text-white">
                  {getComplianceDashboardData?.TotalCaregivers}
                </h2>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-white rounded fs-3">
                    <i className="ri-group-line text-dark"></i>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex col-span-1 flex-col  p-3 gap-3 bg-info-new rounded shadow-lg  justify-between">
              <h3 className="text-white text-lg font-medium ">Pending Items</h3>
              <div className="flex justify-between items-center">
                <h2 className="fs-22 fw-semibold ff-secondary text-white">
                  {getComplianceDashboardData?.PendingItems}
                </h2>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-white rounded fs-3">
                    <i className="ri-hourglass-line text-dark"></i>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex col-span-1 flex-col  p-3 gap-3 bg-warning-new rounded shadow-lg  justify-between">
              <h3 className="text-white text-lg font-medium ">Overdue Items</h3>
              <div className="flex justify-between items-center">
                <h2 className="fs-22 fw-semibold ff-secondary text-white">
                  {getComplianceDashboardData?.OverdueItems}
                </h2>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-white rounded fs-3">
                    <i className="ri-error-warning-line text-dark"></i>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex col-span-1 flex-col  p-3 gap-3 bg-primary-new rounded shadow-lg  justify-between">
              <h3 className="text-white text-lg font-medium ">Calls Today</h3>
              <div className="flex justify-between items-center">
                <h2 className="fs-22 fw-semibold ff-secondary text-white">
                  {getComplianceDashboardData?.TotalCallToday}
                </h2>
                <div className="avatar-sm flex-shrink-0">
                  <span className="avatar-title bg-white rounded fs-3">
                    <i className="ri-phone-line text-dark"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2  gap-4">
            <RecentCallActivity
              data={get_dashboard_recent_call_activity}
              getDashboardRecentCallActivityFunc={
                getDashboardRecentCallActivityFunc
              }
            />
            <UpcomingDeadlines
              data={get_dashboard_upcoming_deadlines}
              getDashboardUpcomingDeadlinesFunc={
                getDashboardUpcomingDeadlinesFunc
              }
            />
          </div>
        </>
      )}
    </>
  );
}
