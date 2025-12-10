import React, { useEffect, useState } from "react";

import "./sideNav.css";
import { useDispatch, useSelector } from "react-redux";
import bigLogo from "../assets/images/logo-dark.png";
import smallLogo from "../assets/images/logo-sm.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  RiApps2Line,
  RiDashboardLine,
  RiFileChartLine,
  RiFileSettingsLine,
  RiPhoneLine,
  RiSettingsLine,
} from "react-icons/ri";
import AdminSideNav from "./AdminSideNav";
import useMediaQuery from "../Utility/MediaQuery/useMediaQuery";
import MockupSideNav from "../Mockups/MockupSideNav";
import Loader from "../Utility/Loader/Loader";

export default function SideNav({ isComingSoon }) {
  const toggleNav = useSelector((state) => state.toggleNav.showNav);
  let isSmTab = useMediaQuery("(max-width:768px)");

  const profileLoader = useSelector(
    (state) => state?.auth?.loading?.getProfile
  );
  useEffect(() => {
    if (toggleNav) {
      document.body.style.overflow = "hidden"; // Disable scrolling
    } else {
      document.body.style.overflow = "auto"; // Enable scrolling
    }
  }, [toggleNav]);
  const location = useLocation();
  const isMockupPage = location.pathname.startsWith("/mockups");
  let checkpathname = location.pathname.split("/")[1];

  // Function to close the sidebar on small screens (used for backdrop click)
  const closeSidebar = () => {
    if (isSmTab) {
      // document.body.classList.remove("vertical-sidebar-enable");
      document.getElementById("closeSidebar")?.click();
    }
  };

  return (
    <>
      {/* ========== App Menu ========== */}
      {/* {JSON.parse(localStorage.getItem("authToken"))?.role == "Agency" ||
      JSON.parse(localStorage.getItem("authToken"))?.role == "User" ? ( */}
      {profileLoader ? (
        <div className="fixed w-100 h-100 bg-white z-[9999]">
          <Loader />
        </div>
      ) : isMockupPage ? (
        <MockupSideNav
          closeSidebar={closeSidebar}
          isComingSoon={isComingSoon}
          isMockupPage={isMockupPage}
          profileLoader={profileLoader}
        />
      ) : JSON.parse(localStorage.getItem("authToken"))?.role == "System" ? (
        <div className={`app-menu navbar-menu`}>
          {/* LOGO */}
          <div className="navbar-brand-box ">
            <Link
              to="/dashboard"
              className=" mx-[10px] my-[15px] justify-center logo logo-light"
            >
              <span className="logo-lg">
                <img
                  src={bigLogo}
                  className="h-[80px] w-[150px] object-contain"
                  alt="true"
                />
              </span>

              <span className="logo-sm">
                <img src={smallLogo} className="h-[50px]" alt="true" />
              </span>
            </Link>
            <button
              type="button"
              className="btn btn-sm p-0 fs-20 header-item float-end btn-vertical-sm-hover"
              id="vertical-hover"
            >
              <i className="ri-record-circle-line" />
            </button>
          </div>
          <div id="scrollbar">
            <div className="container-fluid  p-0">
              <div id="two-column-menu"></div>
              <ul className="navbar-nav" id="navbar-nav">
                <li
                  onClick={closeSidebar}
                  className={`nav-item border-bottom  hover:bg-[#9c1510] overflow-hidden ${
                    isSmTab ? "" : "hover:!overflow-visible"
                  }`}
                >
                  <Link
                    className={`nav-link px-3 items-center ${
                      !toggleNav && "w-[270px] "
                    }  py-3 hover:bg-[#9c1510] group menu-link ${
                      checkpathname == "dashboard" || !checkpathname
                        ? " active"
                        : ""
                    }`}
                    to="/dashboard"
                  >
                    <RiApps2Line
                      className={`group-hover:!text-[#fff] ${
                        toggleNav ? "" : "  !text-[22px]"
                      } `}
                    />
                    {toggleNav ? (
                      <span
                        data-key="t-dashboards "
                        className="group-hover:!text-[#fff] text-nowrap"
                      >
                        Dashboard
                      </span>
                    ) : (
                      <span
                        data-key="t-dashboards "
                        className="group-hover:!text-[#fff] px-[25px] text-nowrap"
                      >
                        Dashboard
                      </span>
                    )}
                  </Link>
                </li>
                <li
                  onClick={closeSidebar}
                  className={`nav-item border-bottom hover:bg-[#9c1510] overflow-hidden ${
                    isSmTab ? "" : "hover:!overflow-visible"
                  }`}
                >
                  <Link
                    className={`nav-link px-3 items-center ${
                      !toggleNav && "w-[270px] "
                    } py-3  menu-link hover:bg-[#9c1510] group ${
                      checkpathname == "agency" ? "active" : ""
                    }`}
                    to="/agency/maintenance"
                  >
                    <RiSettingsLine
                      className={` group-hover:!text-[#fff] ${
                        toggleNav ? "" : " !text-[22px]"
                      } `}
                    />
                    {toggleNav ? (
                      <span
                        data-key="t-dashboards"
                        className="group-hover:!text-[#fff] text-nowrap"
                      >
                        Agency Maintenance{" "}
                      </span>
                    ) : (
                      <span
                        data-key="t-dashboards"
                        className="group-hover:!text-[#fff]   px-[25px] text-nowrap"
                      >
                        Agency Maintenance{" "}
                      </span>
                    )}
                  </Link>
                </li>
                <li
                  className={`${
                    !toggleNav && "group"
                  } nav-item  border-bottom  overflow-hidden ${
                    isSmTab ? "" : "hover:!overflow-visible"
                  }`}
                >
                  <Link
                    className={`nav-link px-3  items-center ${
                      !toggleNav
                        ? "w-[270px] group-hover:bg-[#9c1510] text-[#fff]"
                        : "group hover:bg-[#9c1510]"
                    } py-3  menu-link   ${
                      checkpathname == "sms-report" ||
                      checkpathname == "sms-audit" ||
                      checkpathname == "api-report" ||
                      checkpathname == "compliance-ai-report"
                        ? "active"
                        : ""
                    } menu-link`}
                    to="/agency/maintenance"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseThree"
                    aria-expanded="false"
                    aria-controls="collapseTwo"
                  >
                    <RiFileChartLine
                      className={` group-hover:!text-[#fff] ${
                        toggleNav ? "" : "!text-[22px]"
                      } `}
                    />

                    {toggleNav ? (
                      <span
                        data-key="t-dashboards"
                        className="group-hover:!text-[#fff] text-nowrap"
                      >
                        Reports
                      </span>
                    ) : (
                      <span
                        data-key="t-dashboards"
                        className="group-hover:!text-[#fff]   px-[25px] text-nowrap"
                      >
                        Reports
                      </span>
                    )}
                  </Link>
                  <div
                    id="collapseThree"
                    className={`menu-dropdown collapse visible ${
                      checkpathname == "sms-report" ||
                      checkpathname == "sms-audit" ||
                      checkpathname == "api-report" ||
                      checkpathname == "compliance-ai-report"
                        ? " show"
                        : ""
                    }`}
                    data-bs-parent="#accordionExample"
                  >
                    <ul className="nav  flex-column">
                      <li
                        onClick={closeSidebar}
                        className="nav-item  border-bottom hover:bg-[#9c1510]"
                      >
                        <Link
                          className={`nav-link hover:bg-[#9c1510]  py-3 group menu-link  ${
                            checkpathname == "api-report" ? " active2" : ""
                          }`}
                          to="/api-report"
                        >
                          <RiFileChartLine className="group-hover:!text-[#fff] text-nowrap" />
                          <span className="group-hover:!text-[#fff] text-nowrap">
                            API Report
                          </span>
                        </Link>
                      </li>
                      <li
                        onClick={closeSidebar}
                        className="nav-item  border-bottom hover:bg-[#9c1510]"
                      >
                        <Link
                          className={`nav-link hover:bg-[#9c1510]  py-3 group menu-link  ${
                            checkpathname == "compliance-ai-report"
                              ? " active2"
                              : ""
                          }`}
                          to="/compliance-ai-report"
                        >
                          <RiFileChartLine className="group-hover:!text-[#fff] text-nowrap" />
                          <span className="group-hover:!text-[#fff] text-nowrap">
                            Compliance AI Report
                          </span>
                        </Link>
                      </li>
                      <li
                        onClick={closeSidebar}
                        className="nav-item  hover:bg-[#9c1510]"
                      >
                        <Link
                          className={`nav-link hover:bg-[#9c1510]  py-3 group menu-link  ${
                            checkpathname == "sms-audit" ? " active2" : ""
                          }`}
                          to="/sms-audit"
                        >
                          <RiFileChartLine className="group-hover:!text-[#fff] text-nowrap" />
                          <span className="group-hover:!text-[#fff] text-nowrap">
                            SMS Audit
                          </span>
                        </Link>
                      </li>
                    </ul>
                  </div>
                </li>
                <li
                  className={`${
                    !toggleNav && "group"
                  } nav-item  border-bottom  overflow-hidden ${
                    isSmTab ? "" : "hover:!overflow-visible"
                  } `}
                >
                  <Link
                    className={`nav-link px-3  items-center ${
                      !toggleNav
                        ? "w-[270px] group-hover:bg-[#9c1510] text-[#fff]"
                        : "group hover:bg-[#9c1510]"
                    } py-3 items-center  nav-link hover:bg-[#9c1510] group ${
                      checkpathname == "home-care-management-software" ||
                      checkpathname == "itp-smtp-config" ||
                      checkpathname == "phone-carrier"
                        ? " active"
                        : ""
                    } menu-link`}
                    to="/agency/maintenance"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapseTwo"
                    aria-expanded="false"
                    aria-controls="collapseTwo"
                  >
                    <RiFileSettingsLine
                      className={` group-hover:!text-[#fff] ${
                        toggleNav ? "" : " !text-[22px]"
                      } `}
                    />

                    {toggleNav ? (
                      <span
                        data-key="t-dashboards"
                        className="group-hover:!text-[#fff] text-nowrap"
                      >
                        Setup
                      </span>
                    ) : (
                      <span
                        data-key="t-dashboards"
                        className="group-hover:!text-[#fff]   px-[25px] text-nowrap"
                      >
                        Setup
                      </span>
                    )}
                  </Link>
                  <div
                    id="collapseTwo"
                    className={`menu-dropdown collapse visible ${
                      checkpathname == "phone-carrier" ||
                      checkpathname == "itp-smtp-config" ||
                      checkpathname == "home-care-management-software"
                        ? " show"
                        : ""
                    }`}
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      <ul className="list-unstyled">
                        <li
                          onClick={closeSidebar}
                          className="nav-item  border-top hover:bg-[#9c1510]"
                        >
                          <Link
                            className={`nav-link hover:bg-[#9c1510]  py-3 group menu-link  ${
                              checkpathname == "phone-carrier" ? "active2" : ""
                            }`}
                            to="/phone-carrier"
                          >
                            <RiPhoneLine className="group-hover:!text-[#fff] text-nowrap" />
                            <span
                              className="group-hover:!text-[#fff] text-nowrap"
                              data-key="t-dashboards"
                            >
                              Phone Carrier{" "}
                            </span>
                          </Link>
                        </li>
                        <li
                          onClick={closeSidebar}
                          className="nav-item  border-top hover:bg-[#9c1510]"
                        >
                          <Link
                            className={`nav-link hover:bg-[#9c1510]  py-3 group menu-link  ${
                              checkpathname == "itp-smtp-config"
                                ? "active2"
                                : ""
                            }`}
                            to="/itp-smtp-config"
                          >
                            <RiDashboardLine className="group-hover:!text-[#fff] text-nowrap" />
                            <span
                              className="group-hover:!text-[#fff] text-nowrap"
                              data-key="t-dashboards"
                            >
                              ITP SMTP Config{" "}
                            </span>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            {/* Sidebar */}
          </div>
          <div className="sidebar-background" />
        </div>
      ) : (
        <AdminSideNav closeSidebar={closeSidebar} isComingSoon={isComingSoon} />
      )}
    </>
  );
}
