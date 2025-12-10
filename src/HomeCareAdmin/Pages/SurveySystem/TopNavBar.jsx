import React from 'react'
import { Link } from 'react-router-dom'

const TopNavBar = () => {
    let checkpathname = location.pathname;
  return (
    <>
    <div className="row margin-top-navigation">
      <div className="col-lg-12 col-sm-12 inernl-nav">
        <ul>
            <li className={`nav-item ${ checkpathname == "/admin/survey-system/dashboard" ? "active" : ""}`} >
                <Link className={`nav-link menu-link`} to="/admin/survey-system/dashboard"><i className="ri-home-line" /> <span>Dashboard</span></Link>
            </li>
            <li className={`nav-item ${ checkpathname == "/admin/survey-system/pending-patients-survey" ? "active" : ""}`}>
                <Link className={`nav-link menu-link`} to="/admin/survey-system/pending-patients-survey">
                <i className="ri-file-chart-line" /> <span>Pending Patients Survey</span></Link>
            </li>
            <li className={`nav-item ${ checkpathname == "/admin/survey-system/pending-caregiver-survey" ? "active" : ""}`}>
            <Link className={`nav-link menu-link`} to="/admin/survey-system/pending-caregiver-survey">
            <i className="ri-file-chart-line" /> <span>Pending Caregiver Survey</span></Link>
            </li>
            <li className={`nav-item ${(checkpathname == "/admin/survey-system/patients" ? "active" : "" || checkpathname == "/admin/survey-system/patients/patient-view" ? "active" : "") }`}>
            <Link className={`nav-link menu-link`} to="/admin/survey-system/patients">
            <i className="ri-file-user-line" /> <span>Patients</span></Link>
            </li>
            <li className={`nav-item ${(checkpathname == "/admin/survey-system/caregivers" ? "active" : "" || checkpathname == "/admin/survey-system/patients/caregiver-view" ? "active" : "")}`}>
                <Link className={`nav-link menu-link`} to="/admin/survey-system/caregivers"><i className="ri-chat-4-line" /> <span>Caregivers</span></Link>
            </li>
            <li className={`nav-item ${checkpathname == "/admin/survey-system/repots" ? "active" : ""}`}>
                <Link className={`nav-link menu-link`} to="/admin/survey-system/repots">
                 <i className="ri-folder-chart-line" /> <span>Reports</span></Link>
            </li>
            <li className={`nav-item ${checkpathname == "/admin/survey-system/setup" ? "active" : ""}`}>
            <Link className={`nav-link menu-link`} to="/admin/survey-system/setup">
                <i className="ri-file-settings-line" /> <span>Setup</span></Link>
            </li>
        </ul>
    </div> 
    </div>
    </>
  )
}

export default TopNavBar
