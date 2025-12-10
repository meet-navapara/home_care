import React from "react";
import { Link } from "react-router-dom";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function ReportAnalysesView() {
  return (
    <>
      <UseTitle formattedTitle="View | Reports Ai Analysis" />
      <div className="main-content">
        <div className="page-content">
          <div className="row">
            <div className="col-lg-2">
              <div className="report-tabs-left">
                <ul className="nav nav-underline" id="myTab" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link active"
                      id="basic-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#basic-tab-pane"
                      type="button"
                      role="tab"
                      aria-controls="basic-tab-pane"
                      aria-selected="true"
                    >
                      Basic
                    </button>
                  </li>
                </ul>
                <div className="tab-content" id="myTabContent">
                  <div
                    className="tab-pane fade show active"
                    id="basic-tab-pane"
                    role="tabpanel"
                    aria-labelledby="basic-tab"
                    tabIndex={0}
                  >
                    <div className="input-field mt-3">
                      <label htmlFor="true" className="text-muted">
                        {" "}
                        Report Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Timesheet Management"
                      />
                    </div>
                    <div className="input-field mt-3">
                      <label htmlFor="true" className="text-muted">
                        Report Description
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                    <div className="input-field mt-3">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          role="switch"
                          id="flexSwitchCheckChecked"
                          defaultChecked
                        />
                        <label
                          className="form-check-label"
                          htmlFor="flexSwitchCheckChecked"
                        >
                          Make this report private
                        </label>
                      </div>
                    </div>
                    <div className="input-field mt-2">
                      <button className="btn btn-primary btn-primary-new w-100 mt-2">
                        Apply Changes
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-10">
              <div className="row  margin-top-navigation">
                <div className=" d-sm-flex justify-content-between align-items-center mt-3 mb-0">
                  <h5 className="mb-0 fw-600">Timesheet Management</h5>
                  <div className=" mt-sm-0 mt-3 d-flex gap-1 text-right">
                    <button type="button" className="btn btn-gray">
                      <i className="ri-arrow-left-line text-white" />
                      <span className="text-white">Back</span>
                    </button>
                    <button
                      className="btn btn-info btn-info-new"
                      data-tooltip="Email Report"
                    >
                      <i className="ri-mail-line label-icon align-middle" />
                      <span className="font-w400">Email</span>
                    </button>
                    <button
                      className="btn btn-warning btn-warning-new"
                      data-tooltip="Print Report"
                    >
                      <i className="ri-printer-line label-icon align-middle" />
                      <span className="font-w400">Print</span>
                    </button>
                    <button
                      className="btn btn7"
                      role="button"
                      data-bs-toggle="modal"
                      data-bs-target="#askAiModal"
                    >
                      <i className="ri-robot-2-line label-icon align-middle text-white" />
                      <span className="font-w400 text-white">Ask AI</span>
                    </button>
                    <button
                      className="btn btn-success btn-success-new"
                      role="button"
                      data-bs-toggle="modal"
                      data-bs-target="#scheduleReportModal"
                    >
                      <i className="ri-calendar-check-line fs-14 " />
                      <span className="font-w400">Schedule</span>
                    </button>
                    <div className="dropdown">
                      <Link
                        className="  btn btn-primary btn-primary-new"
                        to="javascript:void(0);"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        {" "}
                        <i className="ri-download-line label-icon align-middle fs-14" />
                        <span className="font-w400">Export</span>
                      </Link>
                      <div className="dropdown-menu dropdown-menu-end">
                        <Link
                          to="app-profile"
                          className="dropdown-item ai-icon "
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="22px"
                            height="22px"
                            viewBox="0 0 24 24"
                          >
                            <path
                              className="fill-[#f13a88]"
                              fill="currentColor"
                              d="M5.75 15h3v-1.5h-2.5v-3h2.5V9h-3q-.425 0-.712.288T4.75 10v4q0 .425.288.713T5.75 15m3.9 0h3q.425 0 .713-.288T13.65 14v-1.5q0-.425-.288-.788t-.712-.362h-1.5v-.85h2.5V9h-3q-.425 0-.712.288T9.65 10v1.5q0 .425.288.763t.712.337h1.5v.9h-2.5zm6.6 0h1.5l1.75-6H18l-1 3.45L16 9h-1.5zM4 20q-.825 0-1.412-.587T2 18V6q0-.825.588-1.412T4 4h16q.825 0 1.413.588T22 6v12q0 .825-.587 1.413T20 20zm0-2h16V6H4zm0 0V6z"
                            ></path>
                          </svg>
                          <span className="ms-2">CSV </span>
                        </Link>
                        <Link
                          to="email-inbox"
                          className="dropdown-item ai-icon"
                        >
                          <i className="ri-file-excel-2-line label-icon align-middle  text-warning" />
                          <span className="ms-2">Excel </span>
                        </Link>
                        <Link
                          to="page-register"
                          className="dropdown-item ai-icon"
                        >
                          <i className="ri-file-pdf-2-line label-icon align-middle  text-success" />
                          <span className="ms-2">PDF </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Ask Ai modal */}
              {/* modal start*/}
              <div
                className="modal fade zoomIn chatbox-modal ask-ai-modal"
                id="askAiModal"
                tabIndex={-1}
                aria-labelledby="askAiModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered modal-lg">
                  <div className="modal-content border-0">
                    <div className="modal-header p-3 bg-success-subtle brn-bg">
                      <h5 className="modal-title" id="askAiModalLabel">
                        Ask AI
                      </h5>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        id="addFolderBtn-close"
                        aria-label="Close"
                      />
                    </div>
                    <div className="modal-body">
                      <div className="user-chat w-100 overflow-hidden">
                        <div className="chat-content d-lg-flex">
                          {/* start chat conversation section */}
                          <div className="w-100 overflow-hidden position-relative">
                            {/* conversation user */}
                            <div className="position-relative">
                              <div
                                className="position-relative"
                                id="users-chat"
                              >
                                <div className="p-3 user-chat-topbar mt-0">
                                  <div className="row align-items-center">
                                    <div className="col-sm-4 col-8 ps-0">
                                      <div className="d-flex align-items-center">
                                        <div className="flex-shrink-0 d-block d-lg-none me-3">
                                          <Link
                                            to="javascript: void(0);"
                                            className="user-chat-remove fs-18 p-1"
                                          >
                                            <i className="ri-arrow-left-s-line align-bottom" />
                                          </Link>
                                        </div>
                                        <div className="d-flex align-items-center">
                                          <div className="flex-shrink-0 chatlist-user-img align-self-center me-2 ms-0">
                                            <i className="ri-robot-2-line fs-16 fw-normal chatLeftUserName bg-success-new text-white" />
                                          </div>
                                          <div className="flex-grow-1">
                                            <h4 className="mb-0 ft-14">AI</h4>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                {/* end chat user head */}
                                <div
                                  className="chat-conversation p-3 p-lg-4 "
                                  id="chat-conversation"
                                  data-simplebar
                                >
                                  <div id="elmLoader"></div>
                                  <div className="msg-body msg-body-notification">
                                    <ul>
                                      <li className="sender">
                                        <span className="senderName">
                                          <i className="ri-robot-2-line" />
                                        </span>
                                        <div className="ai-msg-wrap">
                                          <p className="me-2">
                                            {" "}
                                            Hey, Are you there?{" "}
                                          </p>
                                          <br />
                                          <i className="ri-file-copy-line ms-3 mt-1 d-inline-block" />
                                          <i className="ri-thumb-up-line ms-2 mt-1 d-inline-block" />
                                          <i className="ri-thumb-down-line ms-2 mt-1 d-inline-block" />
                                        </div>
                                      </li>
                                      <li className="repaly">
                                        <p className="me-2">
                                          Lorem ipsum, dolor sit amet elit.
                                          Tempora nesciunt ???{" "}
                                        </p>
                                      </li>
                                      <li className="sender">
                                        <span className="senderName">
                                          <i className="ri-robot-2-line" />
                                        </span>
                                        <div className="ai-msg-wrap">
                                          <p className="me-2">
                                            {" "}
                                            Yes, Lorem ipsum, dolor sit amet
                                            consectetur adipisicing elit.
                                            Tempora nesciunt Lorem ipsum, dolor
                                            sit amet consectetur adipisicing
                                            elit. Tempora nesciunt. Lorem ipsum.{" "}
                                          </p>
                                          <br />
                                          <i className="ri-file-copy-line ms-3 mt-1 d-inline-block" />
                                          <i className="ri-thumb-up-line ms-2 mt-1 d-inline-block" />
                                          <i className="ri-thumb-down-line ms-2 mt-1 d-inline-block" />
                                        </div>
                                      </li>
                                      <li className="repaly">
                                        <p className="me-2">
                                          yes! Lorem Ipsum is simply dummy text
                                          MSME
                                        </p>
                                      </li>
                                      <li className="sender">
                                        <span className="senderName">
                                          <i className="ri-robot-2-line" />
                                        </span>
                                        <div className="ai-msg-wrap">
                                          <p className="me-2">
                                            {" "}
                                            Yes, Lorem ipsum, dolor sit amet
                                            consectetur adipisicing elit.
                                            Tempora nesciunt Lorem ipsum, dolor
                                            sit amet consectetur adipisicing
                                            elit. Tempora nesciunt.
                                          </p>
                                          <br />
                                          <i className="ri-file-copy-line ms-3 mt-1 d-inline-block" />
                                          <i className="ri-thumb-up-line ms-2 mt-1 d-inline-block" />
                                          <i className="ri-thumb-down-line ms-2 mt-1 d-inline-block" />
                                        </div>
                                      </li>
                                      <li className="repaly">
                                        <p className="me-2">
                                          Okay! Lorem Ipsum is simply dummy.
                                        </p>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                                <div
                                  className="alert alert-warning alert-dismissible copyclipboard-alert px-4 fade show "
                                  id="copyClipBoard"
                                  role="alert"
                                >
                                  Message copied
                                </div>
                              </div>

                              <div className="chat-input-section p-3 p-lg-4">
                                <form
                                  id="chatinput-form"
                                  encType="multipart/form-data"
                                >
                                  <div className="row g-0 align-items-center">
                                    <div className="col chat-input-send-text">
                                      <div className="chat-input-feedback">
                                        Please Enter a Message
                                      </div>
                                      <input
                                        type="text"
                                        className="form-control chat-input bg-light border-dark"
                                        id="chat-input"
                                        placeholder="Ask anything..."
                                        autoComplete="off"
                                      />
                                    </div>
                                    <div className="col-auto">
                                      <div className="chat-input-links ms-2">
                                        <div className="links-list-item">
                                          <button
                                            type="button"
                                            className="btn chat-send waves-effect waves-light"
                                          >
                                            <i className="ri-send-plane-fill align-bottom" />
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </form>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Ask Ai modal end */}
              {/* Schedule report modal */}
              <div
                className="modal fade"
                id="scheduleReportModal"
                tabIndex={-1}
                aria-labelledby="scheduleReportModalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-lg modal-dialog-centered">
                  <div className="modal-content border-0">
                    <div className="modal-header p-3">
                      <h1
                        className="modal-title fs-5"
                        id="scheduleReportModalLabel"
                      >
                        Schedule
                      </h1>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      />
                    </div>
                    <div className="modal-body">
                      <form action>
                        <h5 className="text-uppercase">File Settings</h5>
                        <div className="input-field mt-3">
                          <label htmlFor="true" className="text-muted">
                            File type
                          </label>
                          <select name id className="form-select">
                            <option value>Select</option>
                            <option value>Excel</option>
                            <option value>Pdf</option>
                            <option value>CSV</option>
                          </select>
                        </div>
                        <h5 className="text-uppercase mt-4">
                          Schedule Settings
                        </h5>
                        <div className="input-field mt-3">
                          <label htmlFor="true" className="text-muted">
                            Schedule date setting
                          </label>
                          <div className="d-flex gap-1">
                            <div className="w-50">
                              <select name id className="form-select">
                                <option value selected>
                                  Select
                                </option>
                                <option value>Daily</option>
                                <option value>Weekly</option>
                                <option value>Monthly</option>
                                <option value>Yearly</option>
                                <option value>Custom</option>
                              </select>
                            </div>
                            <div className="w-50">
                              <input
                                type="time"
                                name
                                id
                                className="form-control fs-12"
                                defaultValue="02:00"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="input-field mt-3">
                          <label htmlFor="true" className="text-muted">
                            {" "}
                            Override file name{" "}
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Override file name"
                          />
                        </div>
                        <h5 className="text-uppercase mt-4">
                          Delivery Methods
                        </h5>
                        <div className="input-field mt-3">
                          <div className="row">
                            <div className="col-6">
                              <div className="card p-2 border mb-3">
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id="delivery_email"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="delivery_email"
                                  >
                                    Email
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="col-6">
                              <div className="card p-2 border mb-3">
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id="delivery_ftp"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="delivery_ftp"
                                  >
                                    FTP
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="col-12">
                              <div
                                className="card bg-light hidden p-2 mb-2"
                                id="email-fields"
                              >
                                <div className="card-title d-flex justify-content-between align-items-center">
                                  Email
                                </div>
                                <div className="row mb-1">
                                  <div className="col-sm-10">
                                    <input
                                      type="email"
                                      placeholder="Enter your email"
                                      id="email-input"
                                      className="form-control form-control-sm w-100 w-100"
                                    />
                                  </div>
                                  <div className="col-sm-2">
                                    <button
                                      className="btn btn-primary btn-primary-new btn-sm"
                                      id="add-email"
                                    >
                                      Add
                                    </button>
                                  </div>
                                </div>
                                <div id="email-list" />
                              </div>
                            </div>
                            <div className="col-12">
                              <div
                                className="card bg-light hidden p-2 mb-2"
                                id="ftp-fields"
                              >
                                <div className="card-title d-flex justify-content-between align-items-center">
                                  FTP
                                </div>
                                <div className="row mb-1">
                                  <div className="col-sm-3">
                                    <input
                                      type="text"
                                      placeholder="Enter Host"
                                      className="form-control form-control-sm w-100 w-100"
                                    />
                                  </div>
                                  <div className="col-sm-3">
                                    <input
                                      type="text"
                                      placeholder="Enter Username"
                                      className="form-control form-control-sm w-100 w-100"
                                    />
                                  </div>
                                  <div className="col-sm-3">
                                    <input
                                      type="password"
                                      placeholder="Enter Password"
                                      className="form-control form-control-sm w-100 w-100"
                                    />
                                  </div>
                                  <div className="col-sm-2">
                                    <select className="form-select form-select-sm">
                                      <option value={1}>SSL</option>
                                      <option value={1}>TLS</option>
                                    </select>
                                  </div>
                                  <div className="col-sm-1">
                                    <button
                                      className="btn btn-primary btn-primary-new btn-sm"
                                      id="add-ftp"
                                    >
                                      Add
                                    </button>
                                  </div>
                                </div>
                                <div id="ftp-list" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <button className="btn btn-primary btn-primary-new w-100">
                          Apply Changes
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-xl-12 text-end mt-2 mb-1">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="search-filter">
                      <form action="#">
                        <div className="input-group search-area">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Search"
                          />
                          <button type="submit" className="btn py-1">
                            <i className="ri-search-line fs-20 text-muted" />
                          </button>
                        </div>
                      </form>
                    </div>
                    <div className="dropdown">
                      <Link
                        to="javascript:void(0);"
                        role="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <i className="ri-settings-4-fill fs-24" />
                      </Link>
                      <div className="dropdown-menu dropdown-menu-end">
                        <Link
                          to="javascript:void(0);"
                          className="py-2 dropdown-item ai-icon"
                          type="button"
                          data-bs-toggle="modal"
                          data-bs-target="#column-chooser-modal"
                        >
                          <span className>Column Chooser </span>
                        </Link>
                        <Link to="#" className="py-2 dropdown-item ai-icon">
                          <span className>Clear Filter </span>
                        </Link>
                        <Link to="#" className="py-2 dropdown-item ai-icon">
                          <span className>Reset table to default </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="modal fade z-[999999] column-chooser-modal"
                id="column-chooser-modal"
                tabIndex={-1}
                aria-labelledby="column-chooser-modalLabel"
                aria-hidden="true"
              >
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content border-0">
                    <div className="modal-header p-3">
                      <h1
                        className="modal-title fs-5"
                        id="column-chooser-modalLabel"
                      >
                        Column Chooser
                      </h1>
                      <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      />
                    </div>
                    <div className="modal-body">
                      <div className="row">
                        <div className="col-md-4">
                          <form action="#">
                            <div className="input-group search-area">
                              <input
                                type="text"
                                className="form-control"
                                placeholder="Search"
                              />
                              <button type="submit" className="btn py-1">
                                <i className="ri-search-line fs-20 text-muted" />
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                      {/* new column chooser */}
                      <div className="row mt-3">
                        <div className="col-md-2">
                          <h6 className="text-uppercase mb-2">
                            Available Columns
                          </h6>
                          <div className="available-columns">
                            <ul className="dropzone-copy">
                              <div className="col-cate">
                                <h6>Patients</h6>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-1-date-Visit Date"
                                  data-id={1}
                                  data-type="date"
                                  data-name="Visit Date"
                                  data-category="patients"
                                >
                                  Visit Date
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-2-string-Coordinators"
                                  data-id={2}
                                  data-type="string"
                                  data-name="Coordinators"
                                  data-category="patients"
                                >
                                  Coordinators{" "}
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-3-string-Patient"
                                  data-id={3}
                                  data-type="string"
                                  data-name="Patient"
                                  data-category="patients"
                                >
                                  Patient{" "}
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-4-string-Caregiver"
                                  data-id={4}
                                  data-type="string"
                                  data-name="Caregiver"
                                  data-category="patients"
                                >
                                  Caregiver{" "}
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                              </div>
                              <div className="col-cate">
                                <h6>Visits</h6>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-5-date-TF"
                                  data-id={5}
                                  data-type="date"
                                  data-name="TF"
                                  data-category="visits"
                                >
                                  TF
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-6-number-C-Code"
                                  data-id={6}
                                  data-type="number"
                                  data-name="C Code"
                                  data-category="visits"
                                >
                                  C Code
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-7-boolean-HHA-Push"
                                  data-id={7}
                                  data-type="boolean"
                                  data-name="HHA Push"
                                  data-category="visits"
                                >
                                  HHA Push
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-8-boolean-TS"
                                  data-id={8}
                                  data-type="boolean"
                                  data-name="TS"
                                  data-category="visits"
                                >
                                  TS
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                              </div>
                              <div className="col-cate">
                                <h6>Caregivers</h6>
                                <li
                                  className="dropable card p-2 mb-2"
                                  data-id={9}
                                  id="ac-9-string-Name"
                                  data-type="string"
                                  data-name="Name"
                                  data-category="caregivers"
                                >
                                  Name
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-10-number-Phone"
                                  data-id={10}
                                  data-type="number"
                                  data-name="Phone"
                                  data-category="caregivers"
                                >
                                  Phone
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                                <li
                                  className="dropable card p-2 mb-2"
                                  id="ac-11-string-Email"
                                  data-id={11}
                                  data-type="string"
                                  data-name="Email"
                                  data-category="caregivers"
                                >
                                  Email
                                  <i className="ri-delete-bin-line delete-btn" />
                                </li>
                              </div>
                            </ul>
                          </div>
                        </div>
                        <div className="col-md-2">
                          <h6 className="text-uppercase mb-2">
                            Selected Columns
                          </h6>
                          <div className="selected-columns">
                            <ul className="dropzone-copy droppable bg-[#777] min-h-[30px]"></ul>
                          </div>
                        </div>
                        <div className="col-md-2">
                          <h6 className="text-uppercase mb-2">Group By</h6>
                          <div className="group-columns">
                            <ul className="dropzone-copy droppable bg-[#777] min-h-[30px]"></ul>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <h6 className="text-uppercase mb-2">
                            Filter Columns
                          </h6>
                          <div id="column-filters" className="dropzone-copy">
                            <div className="card-header bg-light p-1 px-2 rounded-1 mb-2">
                              <div className="row">
                                <div className="col-4">
                                  <div>
                                    <p className="mb-0">Name</p>
                                  </div>
                                </div>
                                <div className="col-4">
                                  <div>
                                    <p className="mb-0">Operator</p>
                                  </div>
                                </div>
                                <div className="col-4">
                                  <div>
                                    <p className="mb-0" />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="modal-footer">
                      <button
                        type="button"
                        className="btn btn-danger btn-danger-new"
                        data-bs-dismiss="modal"
                      >
                        Close
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-primary-new"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-xl-12">
                  <div className="card mt-2 mb-2 h-inherit">
                    <div className="card-body p-2">
                      <div className="table-responsive">
                        <table
                          className="table table-striped  table-responsive-sm table-sm mb-0 report-table"
                          id="example5"
                        >
                          <thead className="table-light">
                            <tr className="bg-green">
                              <th data-tooltip="Visit Date">Visit Date </th>
                              <th data-tooltip="Admission ID">Adm ID</th>
                              <th data-tooltip="Patient Name">Patient</th>
                              <th data-tooltip="Caregiver Name">
                                C Name/Phone
                              </th>
                              <th data-tooltip="Caregiver Code">C Code</th>
                              <th data-tooltip="Coordinators">Coordinators</th>
                              <th data-tooltip="Schedule Time Start/End">
                                SDL S/E
                              </th>
                              <th data-tooltip="Visit Time Start/End">
                                Visit S/E
                              </th>
                              <th data-tooltip="Visit ID">Visit ID</th>
                              <th data-tooltip="Timely Filling Days">TF</th>
                              <th data-tooltip="Timesheet Send">TS</th>
                              <th data-tooltip="Timesheet Recieve">TR</th>
                              <th data-tooltip="HHA Push" width="8%">
                                HHA Push
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>10/11/2024</td>
                              <td>1234567 </td>
                              <td>John Doe</td>
                              <td>
                                James Smith <br /> 123-456-7890
                              </td>
                              <td>1234</td>
                              <td>Alice Brown </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                <strong>123456</strong>
                              </td>
                              <td>90 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">No</td>
                            </tr>
                            <tr>
                              <td>11/11/2024</td>
                              <td>1224567 </td>
                              <td>James Smith</td>
                              <td>
                                Alice Brown <br /> 123-446-7890
                              </td>
                              <td>1235</td>
                              <td>John Doe </td>
                              <td>
                                04:00 PM
                                <br />
                                05:00 PM
                              </td>
                              <td>
                                06:00 PM
                                <br />
                                07:00 PM
                              </td>
                              <td>
                                <strong>122456</strong>
                              </td>
                              <td>30 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">No</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                            <tr>
                              <td>10/11/2024</td>
                              <td>1234567 </td>
                              <td>John Doe</td>
                              <td>
                                James Smith <br /> 123-456-7890
                              </td>
                              <td>1234</td>
                              <td>Alice Brown </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                <strong>123456</strong>
                              </td>
                              <td>90 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                            <tr>
                              <td>11/11/2024</td>
                              <td>1224567 </td>
                              <td>James Smith</td>
                              <td>
                                Alice Brown <br /> 123-446-7890
                              </td>
                              <td>1235</td>
                              <td>John Doe </td>
                              <td>
                                04:00 PM
                                <br />
                                05:00 PM
                              </td>
                              <td>
                                06:00 PM
                                <br />
                                07:00 PM
                              </td>
                              <td>
                                <strong>122456</strong>
                              </td>
                              <td>30 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">No</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                            <tr>
                              <td>10/11/2024</td>
                              <td>1234567 </td>
                              <td>John Doe</td>
                              <td>
                                James Smith <br /> 123-456-7890
                              </td>
                              <td>1234</td>
                              <td>Alice Brown </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                <strong>123456</strong>
                              </td>
                              <td>90 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                            <tr>
                              <td>11/11/2024</td>
                              <td>1224567 </td>
                              <td>James Smith</td>
                              <td>
                                Alice Brown <br /> 123-446-7890
                              </td>
                              <td>1235</td>
                              <td>John Doe </td>
                              <td>
                                04:00 PM
                                <br />
                                05:00 PM
                              </td>
                              <td>
                                06:00 PM
                                <br />
                                07:00 PM
                              </td>
                              <td>
                                <strong>122456</strong>
                              </td>
                              <td>30 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">No</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                            <tr>
                              <td>10/11/2024</td>
                              <td>1234567 </td>
                              <td>John Doe</td>
                              <td>
                                James Smith <br /> 123-456-7890
                              </td>
                              <td>1234</td>
                              <td>Alice Brown </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                <strong>123456</strong>
                              </td>
                              <td>90 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                            <tr>
                              <td>11/11/2024</td>
                              <td>1224567 </td>
                              <td>James Smith</td>
                              <td>
                                Alice Brown <br /> 123-446-7890
                              </td>
                              <td>1235</td>
                              <td>John Doe </td>
                              <td>
                                04:00 PM
                                <br />
                                05:00 PM
                              </td>
                              <td>
                                06:00 PM
                                <br />
                                07:00 PM
                              </td>
                              <td>
                                <strong>122456</strong>
                              </td>
                              <td>30 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">No</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                            <tr>
                              <td>10/11/2024</td>
                              <td>1234567 </td>
                              <td>John Doe</td>
                              <td>
                                James Smith <br /> 123-456-7890
                              </td>
                              <td>1234</td>
                              <td>Alice Brown </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                05:00 PM
                                <br />
                                08:00 PM
                              </td>
                              <td>
                                <strong>123456</strong>
                              </td>
                              <td>90 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                            <tr>
                              <td>11/11/2024</td>
                              <td>1224567 </td>
                              <td>James Smith</td>
                              <td>
                                Alice Brown <br /> 123-446-7890
                              </td>
                              <td>1235</td>
                              <td>John Doe </td>
                              <td>
                                04:00 PM
                                <br />
                                05:00 PM
                              </td>
                              <td>
                                06:00 PM
                                <br />
                                07:00 PM
                              </td>
                              <td>
                                <strong>122456</strong>
                              </td>
                              <td>30 Days</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                              <td className="bg-dark-theme text-dark">No</td>
                              <td className="bg-dark-theme text-dark">Yes</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start">
                        <div className="col-sm">
                          <div className="text-muted">
                            Showing <span className="fw-semibold">5</span> of{" "}
                            <span className="fw-semibold">25</span>
                            Results
                          </div>
                        </div>
                        <div className="col-sm-auto  mt-3 mt-sm-0">
                          <ul className="pagination pagination-separated pagination-sm mb-0 justify-content-center">
                            <li className="page-item disabled">
                              <Link to="#" className="page-link">
                                ←
                              </Link>
                            </li>
                            <li className="page-item">
                              <Link to="#" className="page-link">
                                1
                              </Link>
                            </li>
                            <li className="page-item active">
                              <Link to="#" className="page-link">
                                2
                              </Link>
                            </li>
                            <li className="page-item">
                              <Link to="#" className="page-link">
                                3
                              </Link>
                            </li>
                            <li className="page-item">
                              <Link to="#" className="page-link">
                                →
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Page-content */}
        </div>
        {/* end main content*/}
      </div>
    </>
  );
}
