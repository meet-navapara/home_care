import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function CaregiverRewardSystemTopnav() {
  const navItems = [
    {
      path: "/admin/caregiver-rewards-system/dashboard",
      icon: "ri-home-line",
      label: "Dashboard",
    },
    {
      path: "/admin/caregiver-rewards-system/referrals-caregivers",
      icon: "ri-share-circle-line",
      label: "Referrals Caregivers",
    },
    {
      path: "/admin/caregiver-rewards-system/referrals-patients",
      icon: "ri-share-circle-line",
      label: "Referrals Patients",
    },
    {
      path: "/admin/caregiver-rewards-system/caregiver-prizes",
      icon: "ri-price-tag-line",
      label: "Caregiver Prizes",
    },
    {
      path: "/admin/caregiver-rewards-system/notifications",
      icon: "ri-notification-line",
      label: "Notifications",
    },
    {
      path: "/admin/caregiver-rewards-system/points",
      icon: "ri-gift-line",
      label: "Points",
    },
    {
      path: "/admin/caregiver-rewards-system/rewards-reports",
      icon: "ri-file-chart-line",
      label: "Reports",
    },
  ];

  const setupItems = [
    { path: "/admin/caregiver-rewards-system/setup", label: "Setup" },
    {
      path: "/admin/caregiver-rewards-system/referral-setup",
      label: "Referral Setup",
    },
  ];

  const location = useLocation();
  return (
    <div className="row margin-top-navigation">
      <div className="col-lg-12 col-sm-12 inernl-nav">
        <ul>
          {navItems.map((item) => (
            <li
              key={item.path}
              className={`nav-item ${
                location.pathname === item.path ? "active" : ""
              }`}
            >
              <Link className="nav-link menu-link" to={item.path}>
                <i className={`${item.icon} me-1`} /> <span>{item.label}</span>
              </Link>
            </li>
          ))}
          <li className="nav-item dropdown-new">
            <Link
              className="nav-link menu-link dropdown-toggle after:border-t-0 after:align-baseline
 after:content-['\f0140']"
              to="#setup"
              data-bs-toggle="collapse"
              role="button"
            >
              <i className="ri-file-settings-line" /> <span>Setup</span>
            </Link>
            <div className="menu-dropdown dropdown-menu">
              <ul className="nav nav-sm flex-column">
                {setupItems.map((item) => (
                  <li
                    key={item.path}
                    className={` ${
                      location.pathname === item.path ? "active" : ""
                    }`}
                  >
                    <Link to={item.path} className="dropdown-item">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
