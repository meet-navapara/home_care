import { Link, useLocation } from "react-router-dom";
import bigLogo from "../assets/images/logo-dark.png";
import smallLogo from "../assets/images/logo-sm.png";
import { useDispatch, useSelector } from "react-redux";
import { DBCheckConfigure, userModules } from "../Redux/Thunks/AuthThunks";
import { useEffect } from "react";
import { removePermission } from "../Redux/Slices/AuthSlice";
import Loader from "../Utility/Loader/Loader";
import MockupPagesTabs from "./MockupPagesTabs";
export const tabs = [
  {
    key: "compliance-agent",
    icon: "ri-account-box-line",
    label: "Compliance Agent",
  },
  { key: "inservice-agent", icon: "ri-user-line", label: "Inservice Agent" },
  {
    key: "attendance-agent",
    icon: "ri-task-line",
    label: "Attendance Agent",
  },
  {
    key: "ai-report-agent",
    icon: "ri-folder-chart-line",
    label: "AI Report Agent",
  },
  {
    key: "ai-staffing-agent",
    icon: "ri-user-star-line",
    label: "AI Staffing Agent",
  },
  { key: "credits", icon: "ri-exchange-dollar-line", label: "Credits" },
  {
    key: "clock-reminder",
    icon: "ri-alarm-line",
    label: "Clock Reminder",
    child: [
      { key: "dashboard", icon: "ri-home-4-line", label: "Dashboard" },
      {
        key: "settings",
        icon: "ri-layout-3-line",
        label: "Setup",
      },
    ],
  },
  // ai compliance automation mockup start
  {
    key: "ai-compliance-automation",
    icon: "ri-exchange-dollar-line",
    label: "AI Compliance Automation",
    child: [
      {
        key: "dashboard",
        icon: "ri-home-4-line",
        label: "Dashboard",
      },
      {
        key: "caregiver-compliance-management",
        icon: "ri-exchange-dollar-line",
        label: "Caregiver Compliance Management",
      },
      {
        key: "settings",
        icon: "ri-layout-3-line",
        label: "Setup",
      },
    ],
  },
  // ai compliance automation mockup start
  //  new Invina mockup start
  {
    key: "patients-intake-portal",
    icon: "ri-user-follow-line",
    label: "Patients Intake Portal",
    child: [
      { key: "dashboard", icon: "ri-home-4-line", label: "Dashboard" },
      // { key: "referrals", icon: "ri-user-line", label: "Referrals" },
      {
        key: "patients",
        icon: "ri-account-circle-2-line",
        label: "Patients",
      },
      { key: "reports", icon: "ri-file-chart-line", label: "Reports" },
      {
        key: "user-maintenance",
        icon: "ri-user-line",
        label: "User Maintenance",
      },
      { key: "setup", icon: "ri-file-settings-line", label: "Setup" },
    ],
  },
];
export default function MockupSideNav({
  closeSidebar,
  isComingSoon,
  isMockupPage,
  profileLoader,
}) {
  const location = useLocation();
  const dispatch = useDispatch();
  const sidebarItems = useSelector((state) => state.auth?.user_permission);
  const toggleNav = useSelector((state) => state.toggleNav.showNav);
  const profile = useSelector((state) => state?.auth?.profile);
  const authToken = JSON.parse(localStorage.getItem("authToken"));
  const role = authToken?.role;
  const currentMainSlug = location.pathname?.split("/")[2];
  const activeItem = sidebarItems.find((item) => item.Slug === currentMainSlug);

  useEffect(() => {
    if (activeItem?.SystemName) {
      if (!isComingSoon) dispatch(DBCheckConfigure(activeItem?.SystemName));
      else dispatch(removePermission());
    }
  }, [activeItem?.SystemName]);

  useEffect(() => {
    if (authToken?.access_token && (role === "Agency" || role === "User")) {
      dispatch(userModules());
    }
  }, [dispatch, authToken?.access_token]);

  const isActive = (key) => {
    const path = location.pathname;
    return (
      path.includes(key) ||
      (key === "ai-staffing-agent" && path.includes("interested-caregivers"))
    );
  };

  if (profileLoader) {
    return (
      <div className="fixed w-100 h-100 bg-white z-[9999]">
        <Loader />
      </div>
    );
  }

  return (
    <div
      className={`app-menu navbar-menu bg-white [scrollbar-width:none] ${
        isActive ? "active" : ""
      }`}
    >
      <div className="navbar-brand-box">
        <Link
          to={`/mockups/admin/compliance-agent`}
          className="justify-center mx-[10px] my-[15px] logo logo-light"
        >
          <span className="logo-lg">
            {profile?.Logo ? (
              <img
                src={profile?.Logo}
                className="h-[80px] w-[150px] object-contain"
                alt="logo"
              />
            ) : (
              <img
                src={bigLogo}
                className="h-[80px] w-[150px] object-contain"
                alt="logo"
              />
            )}
          </span>
          <span className="logo-sm">
            <img
              src={profile?.Logo || smallLogo}
              className="h-[50px] object-contain"
              alt="logo"
            />
          </span>
        </Link>
      </div>
      <div
        id="scrollbar"
        className={`h-[83vh] ${
          toggleNav ? "overflow-y-scroll" : ""
        } [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
      >
        <div className="container-fluid p-0">
          <ul className="navbar-nav" id="navbar-nav">
            {tabs.map(({ key, icon, label, child }) => {
              const active = isActive(key);
              return (
                <li
                  key={key}
                  className={`nav-item border-b last:border-b-0 overflow-hidden hover:!overflow-visible`}
                  onClick={() => {
                    scrollTo(0, 0);
                    closeSidebar();
                  }}
                >
                  <Link
                    to={`${
                      child
                        ? `/mockups/admin/${key}/${child[0].key}`
                        : `/mockups/admin/${key}`
                    }`}
                    className={`nav-link flex items-center px-3 py-3 group menu-link transition-all duration-200 ${
                      active
                        ? "bg-[#000] text-white"
                        : "hover:bg-[#9c1510] hover:text-white"
                    } ${!toggleNav && "w-[270px]"}`}
                  >
                    <i
                      className={`${icon} flex items-center justify-center text-center me-2 text-[22px] ${
                        active
                          ? "text-white"
                          : "text-gray-600 group-hover:text-white"
                      }`}
                    />
                    <span
                      className={`${
                        active
                          ? "text-white"
                          : "text-gray-700 group-hover:text-white"
                      } group-hover:text-nowrap`}
                    >
                      {label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {/* <MockupPagesTabs location={location} /> */}
    </div>
  );
}
