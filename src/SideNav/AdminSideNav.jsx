import { Link, useLocation } from "react-router-dom";
import bigLogo from "../assets/images/logo-dark.png";
import smallLogo from "../assets/images/logo-sm.png";
import { useDispatch, useSelector } from "react-redux";
import { DBCheckConfigure, userModules } from "../Redux/Thunks/AuthThunks";
import { useEffect } from "react";
import { removePermission } from "../Redux/Slices/AuthSlice";
import Loader from "../Utility/Loader/Loader";

export default function AdminSideNav({ closeSidebar, isComingSoon }) {
  const location = useLocation();

  const sidebarItems = useSelector((state) => state.auth?.user_permission);

  const toggleNav = useSelector((state) => state.toggleNav.showNav);

  const profile = useSelector((state) => state?.auth?.profile);
  const logoLoader = useSelector((state) => state?.auth?.loading?.getProfile);
  const sideBarIcons = {
    "ticketing.system": "ri-stack-line",
    "compliance.management": "ri-layout-3-line",
    "notification.system": "ri-notification-3-line",
    "callblast.system": "ri-phone-line",
    "pto.system": "ri-pages-line",
    "survey.system": "ri-rocket-line",
    "timesheet.management": "ri-compass-4-line",
    "aileadprospector.system": "ri-user-search-line",
    "ai.report": "ri-file-chart-line",
    "aiworkflowagent.system": "ri-creative-commons-by-line",
    "recruiting.onboarding": "ri-team-line",
    "inservice.system": "ri-picture-in-picture-fill",
    "caregiver.workpool": "ri-broadcast-fill",
    "incident.tracking": "ri-profile-line",
    "caregiver.rewards": "ri-settings-2-line",
    "form.datacollector": "ri-pie-chart-fill",
    "aicallsentimentanalyzer.system": "ri-customer-service-line",
    "visit.verifications": "ri-list-check-3",
    "reports.aianalysis": "ri-rhythm-line",
    "user.maintenance": "ri-user-line",
    "setup.system": "ri-chat-settings-fill",
  };

  const dispatch = useDispatch();
  const authToken = JSON.parse(localStorage.getItem("authToken"));
  const role = authToken?.role;

  const currentMainSlug = location.pathname?.split("/")[2]; // admin/<slug>

  // Step 1: Find active system
  const activeItem = sidebarItems.find((item) => item.Slug === currentMainSlug);

  useEffect(() => {
    if (activeItem?.SystemName)
      if (!isComingSoon) {
        dispatch(DBCheckConfigure(activeItem?.SystemName));
      } else {
        dispatch(removePermission());
      }
  }, [activeItem?.SystemName]);

  useEffect(() => {
    if (authToken?.access_token && (role === "Agency" || role === "User")) {
      dispatch(userModules());
    }
  }, []);

  return (
    <div className="app-menu navbar-menu bg-white scrollbar-hide">
      <div className="navbar-brand-box ">
        <Link
          to={`/admin/${sidebarItems[0]?.Slug}${
            sidebarItems[0]?.children?.length
              ? `/${sidebarItems[0]?.children[0]?.Slug}`
              : ""
          }`}
          className="justify-center mx-[10px] my-[15px] logo logo-light"
        >
          <span className="logo-lg relative h-[80px]">
            {profile?.Logo ? (
              <img
                src={profile?.Logo}
                className="h-[80px] w-[150px] object-contain"
                alt="true"
              />
            ) : (
              !localStorage.getItem("authToken") && (
                <img
                  src={bigLogo}
                  className="h-[80px] w-[150px] object-contain"
                  alt="true"
                />
              )
            )}
          </span>

          <span className="logo-sm">
            {profile?.Logo ? (
              <img
                src={profile?.Logo}
                className="h-[50px] object-contain"
                alt="true"
              />
            ) : (
              !localStorage.getItem("authToken") && (
                <img
                  src={smallLogo}
                  className="h-[50px] object-contain"
                  alt="true"
                />
              )
            )}
          </span>
        </Link>
      </div>

      <div
        id="scrollbar"
        className={`h-[83vh] 
    ${toggleNav ? "overflow-y-scroll" : ""} 
    scrollbar-hide
  `}
      >
        <div className="container-fluid  p-0">
          <div id="two-column-menu"></div>
          <ul className="navbar-nav " id="navbar-nav">
            <>
              {/* <li
                  className="nav-item  hover:bg-[#9c1510] border-b last:border-b-0 overflow-hidden hover:!overflow-visible"
                  onClick={() => {
                    scrollTo(0, 0), closeSidebar();
                  }}
                >
                  <Link
                    className={`nav-link px-3 items-center ${
                      !toggleNav && "w-[270px] "
                    }  py-3 hover:bg-[#9c1510] group menu-link
             ${
               location.pathname?.split("/")[2] === "dashboard" ? "active" : ""
             }`}
                    to={`/admin/dashboard`}
                  >
                    <i
                      className={`ri-apps-2-line items-center justify-center flex group-hover:!text-[#fff] text-center !leading-[20px] me-2 text-[22px]`}
                    />

                    {toggleNav ? (
                      <span
                        data-key="t-dashboards "
                        className="group-hover:!text-[#fff] "
                      >
                        Dashboard
                      </span>
                    ) : (
                      <span
                        data-key="t-dashboards "
                        className="group-hover:!text-[#fff]  group-hover:text-nowrap"
                      >
                        Dashboard
                      </span>
                    )}
                  </Link>
                </li> */}

              {/* It's Temporary */}

              {sidebarItems.map((item, index) => {
                const iconClass =
                  sideBarIcons[item.SystemName] || "ri-question-line";

                return (
                  <li
                    key={index}
                    className="nav-item border-bottom hover:bg-[#9c1510] overflow-hidden hover:!overflow-visible"
                    onClick={() => {
                      scrollTo(0, 0), closeSidebar();
                    }}
                  >
                    <Link
                      className={`nav-link px-3 items-center ${
                        !toggleNav && "w-[270px] "
                      }  py-3 hover:bg-[#9c1510] group menu-link
                                    ${
                                      location.pathname?.split("/")[2] ===
                                        item.Slug &&
                                      location.pathname?.split("/")[3] ===
                                        "ai-report"
                                        ? ""
                                        : location.pathname?.split("/")[2] ===
                                          item.Slug
                                        ? "active"
                                        : ""
                                    }`}
                      to={`/admin/${item.Slug}${
                        item?.children?.[0]?.Slug
                          ? `/${item?.children?.[0]?.Slug}`
                          : ""
                      }`}
                    >
                      <i
                        className={`${iconClass} items-center justify-center flex group-hover:!text-[#fff] text-center !leading-[20px] me-2 text-[22px]`}
                      />

                      {toggleNav ? (
                        <span
                          data-key="t-dashboards "
                          className="group-hover:!text-[#fff] "
                        >
                          {item.ModuleName}
                        </span>
                      ) : (
                        <span
                          data-key="t-dashboards "
                          className="group-hover:!text-[#fff]  group-hover:text-nowrap"
                        >
                          {item.ModuleName}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </>
          </ul>
        </div>
      </div>
      <style>
        {`
        .animate-shimmer {
          animation: shimmer 8s infinite linear;
          background-size: 400% 100%;
        }
        @keyframes shimmer {
          0% {
            background-position: -400% 0;
          }
          100% {
            background-position: 400% 0;
          }
        }
      `}
      </style>
    </div>
  );
}
