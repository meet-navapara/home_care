import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import TotalBlast from "./TotalBlast";
import ComplianceBlast from "./ComplianceBlast";
import RecentActivity from "./RecentActivity";
import NotificationDashboard from "./NotificationDashboard";
import TimesheetBlast from "./TimesheetBlast";

const NotificationSystemDashboard = () => {
  return (
    <>
      <UseTitle formattedTitle="Dashboard | Notification System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <NotificationDashboard />
            <div className="row">
              <TotalBlast />
              <ComplianceBlast />
              <TimesheetBlast />
              <RecentActivity />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationSystemDashboard;
