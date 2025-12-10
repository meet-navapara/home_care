import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function TimesheetManagementNavbar() {
  const location = useLocation();
  const [isSetupOpen, setIsSetupOpen] = useState(false);

  const navItems = [
    {
      path: "/admin/timesheet-management/dashboard",
      icon: "ri-home-line",
      label: "Dashboard",
    },
    {
      path: "/admin/timesheet-management/digital-timesheet-system",
      icon: "ri-compass-4-line",
      label: "Digital Timesheet System",
    },
    {
      path: "#",
      icon: "ri-file-settings-line",
      label: "Setup",
      dropdown: true,
      subItems: [
        { path: "/admin/timesheet-management/reason", label: "Reason" },
        {
          path: "/admin/timesheet-management/autojobs",
          label: "Auto Jobs",
        },
        {
          path: "/admin/timesheet-management/customization",
          label: "Timesheet Customization",
        },
      ],
    },
  ];

  const isSetupActive = navItems.find(
    (item) =>
      item.dropdown &&
      item.subItems.some((subItem) => location.pathname === subItem.path)
  );

  return (
    <div className="row margin-top-navigation">
      <div className="col-lg-12 col-sm-12 inernl-nav">
        <ul>
          {navItems.map((item, index) => (
            <li
              key={index}
              className={`nav-item ${
                location.pathname === item.path ||
                (item.dropdown && isSetupActive)
                  ? "active"
                  : ""
              } ${item.dropdown ? "dropdown-new" : ""}`}
              onMouseEnter={() => item.dropdown && setIsSetupOpen(true)}
              onMouseLeave={() => item.dropdown && setIsSetupOpen(false)}
            >
              <Link
                className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline
 after:content-['\f0140']"
                to={item.path}
              >
                <i className={item.icon} /> <span>{item.label}</span>
              </Link>

              {item.dropdown && (
                <div
                  className={`menu-dropdown dropdown-menu ${
                    isSetupOpen ? "show" : ""
                  }`}
                >
                  <ul className="nav nav-sm flex-column">
                    {item.subItems.map((subItem, subIndex) => (
                      <li
                        key={subIndex}
                        className={
                          location.pathname === subItem.path ? "active" : ""
                        }
                      >
                        <Link to={subItem.path} className="dropdown-item">
                          {subItem.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
