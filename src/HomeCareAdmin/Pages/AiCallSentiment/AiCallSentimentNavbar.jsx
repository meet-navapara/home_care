import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function InternalNav() {
  const navItems = [
    {
      to: "/admin/ai-call-sentiment-analyzer/dashboard",
      icon: "ri-home-line",
      label: "Dashboard",
    },
    {
      to: "/admin/ai-call-sentiment-analyzer/calls",
      icon: "ri-phone-line",
      label: "Calls",
    },
    { to: "#", icon: "ri-file-settings-line", label: "Setup" },
  ];

  const location = useLocation();
  const activePath = location.pathname;

  return (
    <div className="row margin-top-navigation">
      <div className="col-lg-12 col-sm-12 inernl-nav">
        <ul>
          {navItems.map((item, index) => (
            <li
              className={`nav-item ${activePath === item.to ? "active" : ""}`}
              key={index}
            >
              <Link className={`nav-link menu-link `} to={item.to}>
                <i className={item.icon}></i> <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
