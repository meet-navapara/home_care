import React from "react";
import { Link } from "react-router-dom";



export default function NavTop() {

    let checkpathname = location.pathname;
    

    return (
        <>
            
               <div className="row margin-top-navigation">
                  <div className="col-lg-12 col-sm-12 inernl-nav">
                     <ul>
                        <li className={`nav-item  ${checkpathname == "/admin/pto-system/dashboard" ? " active" : ""}`}>
                            <Link
                                className={`nav-link menu-link`}
                                to="/admin/pto-system/dashboard"
                                >
                                <i className="ri-home-line"></i>{" "}
                                <span className="group-hover:!text-[#fff]">
                                    Dashboard
                                </span>
                            </Link>
                        </li>
                        <li  className={`nav-item  ${checkpathname == "/admin/pto-system/caregiver-pto" ? " active" : ""}`}>
                            <Link
                                className={`nav-link menu-link`}
                                to="/admin/pto-system/caregiver-pto"
                                >
                                <i className="ri-timer-line"></i>{" "}
                                <span className="group-hover:!text-[#fff]">
                                    Caregiver PTO
                                </span>
                            </Link>
                        </li>
                        <li  className={`nav-item  ${checkpathname == "/admin/pto-system/office-staff-pto" ? " active" : ""}`}>
                            <Link
                                className={`nav-link menu-link`}
                                to="/admin/pto-system/office-staff-pto"
                                >
                                <i className="ri-home-office-line"></i>{" "}
                                <span className="group-hover:!text-[#fff]">
                                    Office Staff PTO
                                </span>
                            </Link>
                        </li>
                        <li  className={`nav-item  ${checkpathname == "/admin/pto-system/setup" ? " active" : ""}`}>
                            <Link
                                className={`nav-link menu-link`}
                                to="/admin/pto-system/setup"
                                >
                                <i className="ri-user-line"></i>{" "}
                                <span className="group-hover:!text-[#fff]">
                                    Setup
                                </span>
                            </Link>
                        </li>
                        <li  className={`nav-item  ${checkpathname == "#" ? " active" : ""}`}>
                            <Link
                                className={`nav-link menu-link`}
                                to="/admin/pto-system/reports"
                                >
                                <i className="ri-rhythm-line"></i>{" "}
                                <span className="group-hover:!text-[#fff]">
                                    Reports
                                </span>
                            </Link>
                        </li>
                     </ul>
                  </div>
               </div>
            
        </>
    );
}