import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function NavTop() {
  let checkpathname = location.pathname;

  return (
    <>
      <div className="row margin-top-navigation">
        <div className="col-lg-12 col-sm-12 inernl-nav">
          <ul>
            <li
              className={`nav-item  ${
                checkpathname == "/admin/recruiting-onboarding-system/dashboard"
                  ? " active"
                  : ""
              }`}
            >
              <Link
                className={`nav-link menu-link`}
                to="/admin/recruiting-onboarding-system/dashboard"
              >
                <i className="ri-home-line"></i>{" "}
                <span className="group-hover:!text-[#fff]">Dashboard</span>
              </Link>
            </li>
            <li
              className={`nav-item dropdown-new  
                        ${
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/qr-campaign-management" ||
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/recruiting-management" ||
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/onboarding-management" ||
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/training-management"
                            ? " active"
                            : ""
                        }`}
            >
              <Link
                className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline
 after:content-['\f0140']"
                to=""
                data-bs-toggle="collapse"
                role="button"
                aria-expanded="false"
                aria-controls="reports"
              >
                <i className="ri-file-list-line" />{" "}
                <span data-key="t-dashboards">Management</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="reports">
                <ul className="nav nav-sm flex-column">
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname ==
                        "/admin/recruiting-onboarding-system/qr-campaign-management"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/qr-campaign-management"
                    >
                      <span className="group-hover:!text-[#fff]">
                        QR/Campaign Mgmt
                      </span>
                    </Link>
                  </li>
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname ==
                        "/admin/recruiting-onboarding-system/recruiting-management"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/recruiting-management"
                    >
                      <span className="group-hover:!text-[#fff]">
                        Recruiting Mgmt
                      </span>
                    </Link>
                  </li>
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname ==
                        "/admin/recruiting-onboarding-system/onboarding-management"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/onboarding-management"
                    >
                      <span className="group-hover:!text-[#fff]">
                        Onboarding Mgmt
                      </span>
                    </Link>
                  </li>
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname ==
                        "/admin/recruiting-onboarding-system/training-management"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/training-management"
                    >
                      <span className="group-hover:!text-[#fff]">
                        Training Mgmt
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li
              className={`nav-item  ${
                checkpathname == "/admin/recruiting-onboarding-system/hr-approval"
                  ? " active"
                  : ""
              }`}
            >
              <Link
                className={`nav-link menu-link`}
                to="/admin/recruiting-onboarding-system/hr-approval"
              >
                <i className="ri-bank-card-line"></i>{" "}
                <span className="group-hover:!text-[#fff]">HR Approval</span>
              </Link>
            </li>
            <li
              className={`nav-item  ${
                checkpathname == "/admin/recruiting-onboarding-system/chat"
                  ? " active"
                  : ""
              }`}
            >
              <Link
                className={`nav-link menu-link`}
                to="/admin/recruiting-onboarding-system/chat"
              >
                <i className="ri-layout-4-line"></i>{" "}
                <span className="group-hover:!text-[#fff]">Chat</span>
              </Link>
            </li>
            <li
              className={`nav-item  ${
                checkpathname ==
                "/admin/recruiting-onboarding-system/document-received"
                  ? " active"
                  : ""
              }`}
            >
              <Link
                className={`nav-link menu-link`}
                to="/admin/recruiting-onboarding-system/document-received"
              >
                <i className="ri-bank-card-line"></i>{" "}
                <span className="group-hover:!text-[#fff]">
                  Document Recieved
                </span>
              </Link>
            </li>
            <li
              className={`nav-item dropdown-new  
                        ${
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/stage-reports" ||
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/lead-reports"
                            ? " active"
                            : ""
                        }`}
            >
              <Link
                className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline
 after:content-['\f0140']"
                to=""
                data-bs-toggle="collapse"
                role="button"
                aria-expanded="false"
                aria-controls="reports"
              >
                <i className="ri-file-list-line" />{" "}
                <span data-key="t-dashboards">Reports</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="reports">
                <ul className="nav nav-sm flex-column">
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname ==
                        "/admin/recruiting-onboarding-system/stage-reports"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/stage-reports"
                    >
                      <span className="group-hover:!text-[#fff]">
                        Stage Reports
                      </span>
                    </Link>
                  </li>
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname ==
                        "/admin/recruiting-onboarding-system/lead-reports"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/lead-reports"
                    >
                      <span className="group-hover:!text-[#fff]">
                        Lead Reports
                      </span>
                    </Link>
                  </li>
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname == "/admin/recruiting-onboarding-system/other"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/other"
                    >
                      <span className="group-hover:!text-[#fff]">Other</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li
              className={`nav-item dropdown-new  
                        ${
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/setup-1" ||
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/setup-2" ||
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/setup-3" ||
                          checkpathname ==
                            "/admin/recruiting-onboarding-system/setup-4"
                            ? " active"
                            : ""
                        }`}
            >
              <Link
                className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline
 after:content-['\f0140']"
                to=""
                data-bs-toggle="collapse"
                role="button"
                aria-expanded="false"
                aria-controls="reports"
              >
                <i className="ri-chat-settings-fill" />{" "}
                <span data-key="t-dashboards">Setup</span>
              </Link>
              <div className="menu-dropdown dropdown-menu" id="reports">
                <ul className="nav nav-sm flex-column">
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname == "/admin/recruiting-onboarding-system/setup-1"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/setup-1"
                    >
                      <span className="group-hover:!text-[#fff]">Setup 1</span>
                    </Link>
                  </li>
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname == "/admin/recruiting-onboarding-system/setup-2"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/setup-2"
                    >
                      <span className="group-hover:!text-[#fff]">Setup 2</span>
                    </Link>
                  </li>
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname == "/admin/recruiting-onboarding-system/setup-3"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/setup-3"
                    >
                      <span className="group-hover:!text-[#fff]">Setup 3</span>
                    </Link>
                  </li>
                  <li className>
                    <Link
                      className={`dropdown-item ${
                        checkpathname == "/admin/recruiting-onboarding-system/setup-4"
                          ? " active"
                          : ""
                      }`}
                      to="/admin/recruiting-onboarding-system/setup-4"
                    >
                      <span className="group-hover:!text-[#fff]">Setup 4</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
