

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function AiWorkFlowAgentHeader() {
    const location = useLocation();

    const navItems = [
        { to: "/admin/ai-workflow-agent/dashboard5", icon: "ri-home-line", label: "Dashboard" },
        { to: "/admin/ai-workflow-agent/setup5", icon: "ri-file-chart-line", label: "Setup" },
    ];

    return (
        <div className="row margin-top-navigation">
            <div className="col-lg-12 col-sm-12 inernl-nav">
                <ul>
                    {navItems.map((item, index) => (
                        <li className={`nav-item ${location.pathname === item.to ? "active" : ""}`} key={index}>
                            <Link className="nav-link menu-link" to={item.to}>
                                <i className={item.icon}></i> <span>{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
