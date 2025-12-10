import React from 'react'
import { Link } from 'react-router-dom'


const TopNavBar = () => {
  let checkpathname = location.pathname;


  return (
    <>
        <div className="row margin-top-navigation">
            <div className="col-lg-12 col-sm-12 inernl-nav">
                <ul>
                <li className={`nav-item ${ checkpathname == "/admin/notification-system/dashboard" ? "active" : "" }`}>
                    <Link className={'nav-link group menu-link'} to="/admin/notification-system/dashboard"><i className="ri-home-line" /> <span>Dashboard</span></Link>
                </li>
                <li className={`nav-item ${checkpathname == "/admin/notification-system/chat" ? "active" : "" }`}>
                <Link className={`nav-link group menu-link `} to="/admin/notification-system/chat">
                    <i className="ri-chat-1-line" />
                    <span className="group-hover:!text-[#fff]"> Chat</span>
                </Link>
                </li>
                <li className={`nav-item ${(checkpathname == "/admin/notification-system/caregiver-sms-blast" ? "active" : "" || checkpathname == "/admin/notification-system/caregiver-sms-view" ? "active" : "") ||
                    checkpathname == "/admin/notification-system/add-caregiver-sms" ? "active" : ""
                 }`}>
                    <Link className={`nav-link menu-link`} to="/admin/notification-system/caregiver-sms-blast"><i className="ri-chat-4-line" /> <span>Caregiver SMS Blast</span></Link>
                </li>
                <li className={`nav-item ${(checkpathname == "/admin/notification-system/caregiver-email-blast" ? "active" : "" || checkpathname == "/admin/notification-system/add-caregiver-email" ? "active" : "" || checkpathname == "/admin/notification-system/caregiver-email-view" ? "active" : "") 
                 }`}>
                <Link className={`nav-link menu-link`} to="/admin/notification-system/caregiver-email-blast"><i className="ri-mail-line" /> <span>Caregiver Email Blast</span></Link>
                </li>
                <li className={`nav-item ${(checkpathname == "/admin/notification-system/compliance-sms-blast" ? "active" : "" || checkpathname == "/admin/notification-system/compliance-sms-view" ? "active" : "" || checkpathname == "/admin/notification-system/add-compliance-sms" ? "active" : "" ||checkpathname == "" ? "active" : "") 
                 }`}>
                <Link className={`nav-link menu-link`} to="/admin/notification-system/compliance-sms-blast"> <i className="ri-message-3-line" /> <span>Compliance SMS Blast</span></Link>
                </li>
                <li className={`nav-item ${(checkpathname == "/admin/notification-system/timesheet-sms-blast" ? "active" : "" || checkpathname == "/admin/notification-system/add-old-timesheet-sms-blast" ? "active" : "" || checkpathname == "/admin/notification-system/old-timesheet-sms-view" ? "active" : "") 
                 }`}>
                <Link className={`nav-link menu-link`} to="/admin/notification-system/timesheet-sms-blast"> <i className="ri-time-line" /> <span>Old Timesheet SMS Blast</span></Link>
                </li>
                <li className={`nav-item ${(checkpathname == "/admin/notification-system/patient-sms-blast" ? "active" : "" || checkpathname == "/admin/notification-system/patient-sms-view" ? "active" : "" || checkpathname == "/admin/notification-system/add-patient-sms-blast" ? "active" : "" || checkpathname == "" ? "active" : "") 
                 }`}>
                <Link className={'nav-link menu-link'} to="/admin/notification-system/patient-sms-blast"><i className="ri-empathize-line" /> <span>Patient SMS Blast </span>
                </Link>
                </li>
                <li className={`nav-item ${ checkpathname == "/admin/notification-system/templates" ? "active" : "" }`}>
                    <Link className={'nav-link menu-link'} to="/admin/notification-system/templates"><i className="ri-pages-line" /> <span>Templates</span></Link>
                </li>
                <li className={`nav-item ${checkpathname == "/admin/notification-system/queues" ? "active" : ""}`}>
                    <Link className="nav-link menu-link" to="/admin/notification-system/queues"><i className="ri-pages-line" /> <span>Queues</span></Link>
                </li>
                </ul>
            </div>
        </div>
    </>
  )
}

export default TopNavBar
