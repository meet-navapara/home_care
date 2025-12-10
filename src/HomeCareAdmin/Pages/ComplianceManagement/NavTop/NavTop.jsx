import React from "react";
import { Link } from "react-router-dom";



export default function NavTop() {

    let checkpathname = location.pathname;

    return (
        <>

            <div className="row margin-top-navigation">
                <div className="col-lg-12 col-sm-12 inernl-nav">
                    <ul>
                        <li className={`nav-item  ${checkpathname == "/admin/compliance-management/dashboard" ? " active" : ""}`}>
                            <Link
                                className={`nav-link menu-link`}
                                to="/admin/compliance-management/dashboard"
                            >
                                <i className="ri-home-line"></i>{" "}
                                <span className="group-hover:!text-[#fff]">
                                    Dashboard
                                </span>
                            </Link>
                        </li>

                        <li className={`nav-item  ${checkpathname == "/admin/compliance-management/compliance-overview" ? " active" : ""}`}>
                            <Link
                                className={`nav-link menu-link`}
                                to="/admin/compliance-management/compliance-overview"
                            >
                                <i className=" ri-compass-4-line"></i>{" "}
                                <span className="group-hover:!text-[#fff]">
                                    Compliance Overview
                                </span>
                            </Link>
                        </li>
                        <li className={`nav-item  ${checkpathname == "/admin/compliance-management/setup" ? " active" : ""}`}>
                            <Link
                                className={`nav-link menu-link`}
                                to="/admin/compliance-management/setup"
                            >
                                <i className=" ri-file-settings-line"></i>{" "}
                                <span className="group-hover:!text-[#fff]">
                                    Setup
                                </span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>

        </>
    );
}