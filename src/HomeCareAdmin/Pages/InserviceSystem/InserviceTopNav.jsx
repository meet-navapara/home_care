import React from "react";
import { Link, useLocation } from "react-router-dom";

const InserviceTopNav = () => {
    const location = useLocation();
  const checkpathname = location.pathname;

  return (
  
      <div className="row margin-top-navigation">
        <div className="col-lg-12 col-sm-12 inernl-nav">
          <ul>
            <li
              className={`nav-item ${
                checkpathname == "/admin/inservice-system/dashboard"
                  ? "active"
                  : ""
              } `}
            >
              <Link
                className={`nav-link menu-link`}
                to="/admin/inservice-system/dashboard"
              >
                <i className="ri-home-line"></i>{" "}
                <span className="group-hover:!text-[#fff]">Dashboard</span>
              </Link>
            </li>
            <li
              className={`nav-item  ${
                checkpathname == "/admin/inservice-system/caregivers"
                  ? "active"
                  : ""
              }`}
            >
              <Link
                className={`nav-link menu-link`}
                to="/admin/inservice-system/caregivers"
              >
                <i className="ri-message-2-line"></i>{" "}
                <span className="group-hover:!text-[#fff]">Caregivers</span>
              </Link>
            </li>
            <li
              className={`nav-item  ${
                checkpathname == "/admin/inservice-system/inservices"
                  ? "active"
                  : ""
              }`}
            >
              <Link
                className={`nav-link menu-link`}
                to="/admin/inservice-system/inservices"
              >
                <i className="ri-message-2-line"></i>{" "}
                <span className="group-hover:!text-[#fff]">Inservices</span>
              </Link>
            </li>
            <li
              className={`dropdown-new nav-item ${
                checkpathname == "/admin/inservice-system/bundle"
                  ? "active "
                  : "" || checkpathname == "/admin/inservice-system/edit-bundle"
                  ? "active "
                  : "" ||
                    checkpathname ==
                      "/admin/inservice-system/inservice-setup/video"
                  ? "active "
                  : "" ||
                    checkpathname ==
                      "/admin/inservice-system/inservice-setup/add-video"
                  ? "active "
                  : "" ||
                    checkpathname ==
                      "/admin/inservice-system/inservice-setup/edit-video"
                  ? "active "
                  : "" || checkpathname == "/admin/inservice-system/add-bundle"
                  ? "active "
                  : ""
              }`}
            >
              <Link className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline after:content-['\f0140']">
                <i className="ri-file-list-line" />{" "}
                <span data-key="t-dashboards">Inservice Setup</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="reports">
                <ul className="nav nav-sm flex-column">
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link `}
                      to="/admin/inservice-system/bundle"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Bundles
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link nav-link group menu-link `}
                      to="/admin/inservice-system/inservice-setup/video"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Videos/Topics
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li
              className={`dropdown-new nav-item ${
                checkpathname == "/admin/inservice-system/bundle-status"
                  ? "active"
                  : "" ||
                    checkpathname == "/admin/inservice-system/video-complete"
                  ? "active"
                  : ""
              }`}
            >
              <Link className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline after:content-['\f0140']">
                <i className="ri-file-list-line" />{" "}
                <span data-key="t-dashboards">Reports</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="reports">
                <ul className="nav nav-sm flex-column">
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link `}
                      to="/admin/inservice-system/bundle-status"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Bundle Status
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link nav-link group menu-link `}
                      to="/admin/inservice-system/video-complete"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Video Complete
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li
              className={`dropdown-new nav-item ${
                checkpathname == "/admin/inservice-system/hha-exports/manual"
                  ? "active"
                  : ""
              }`}
            >
              <Link className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline after:content-['\f0140']">
                <i className="ri-file-list-line" />{" "}
                <span data-key="t-dashboards">HHA Exports</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="reports">
                <ul className="nav nav-sm flex-column">
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link `}
                      to="/admin/inservice-system/hha-exports/manual"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Manual
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li
              className={`dropdown-new nav-item ${
                checkpathname == "/admin/inservice-system/settings/hha-topics"
                  ? "active"
                  : "" ||
                    checkpathname == "/admin/inservice-system/settings/pay-code"
                  ? "active"
                  : ""
              }`}
            >
              <Link className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline after:content-['\f0140']">
                <i className="ri-file-list-line" />{" "}
                <span data-key="t-dashboards">Setting</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="reports">
                <ul className="nav nav-sm flex-column">
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link `}
                      to="/admin/inservice-system/settings/hha-topics"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        HHA Topics
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      className={`hover:bg-[#eff2f7] nav-link group menu-link `}
                      to="/admin/inservice-system/settings/pay-code"
                    >
                      <span className="text-[#000]  group-hover:!text-[#000]">
                        Pay Code
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
   
  );
};

export default InserviceTopNav;
