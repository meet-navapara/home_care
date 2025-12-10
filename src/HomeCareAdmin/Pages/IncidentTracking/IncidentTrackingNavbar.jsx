

import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function IncidentTrackingNavbar() {
    const location = useLocation();
    return (
        <>

            <div className="row margin-top-navigation">
                <div className="col-lg-12 col-sm-12 inernl-nav">
                    <ul>
                        <li className={`nav-item ${location.pathname === "/admin/incident-tracking/dashboard" ? "active" : ""}`}>
                            <Link className="nav-link menu-link" to="/admin/incident-tracking/dashboard">
                                <i className="ri-layout-4-line" /> <span>Dashboard</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${location.pathname === "/admin/incident-tracking/incident-tracking" ? "active" : ""}`}>
                            <Link className="nav-link menu-link" to="/admin/incident-tracking/incident-tracking">
                                <i className="ri-bank-card-line" /> <span>Incident Tracking</span>
                            </Link>
                        </li>
                        <li className={`nav-item ${location.pathname === "/admin/incident-tracking/setup" ? "active" : ""}`}>
                            <Link className="nav-link menu-link" to="/admin/incident-tracking/setup">
                                <i className="ri-file-settings-line" /> <span>Setup</span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}
