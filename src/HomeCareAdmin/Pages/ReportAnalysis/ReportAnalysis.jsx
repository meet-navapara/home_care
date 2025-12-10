import React, { useState } from "react";
import Pagination from "../../Components/Pagination/Pagination";
import { Link } from "react-router-dom";
import { FaFolder, FaListUl, FaThLarge } from "react-icons/fa";
import UseTitle from "../../../Utility/UseTitle/UseTitle";

export default function ReportAnalysis() {
  const [currentRecords, setCurrentRecords] = useState([]);

  const availableColumns = [
    "Visit Date",
    "Adm ID",
    "Patient",
    "C Name/Phone",
    "C Code",
    "Coordinators",
    "SDL S/E",
    "Visit S/E",
    "Visit ID",
    "TF",
  ];
  const selectedColumns = ["TS", "TR", "HHA Push"];

  const [available, setAvailable] = useState(availableColumns);
  const [selected, setSelected] = useState(selectedColumns);

  const moveCard = (column, fromAvailable) => {
    if (fromAvailable) {
      setAvailable(available.filter((item) => item !== column));
      setSelected([...selected, column]);
    } else {
      setSelected(selected.filter((item) => item !== column));
      setAvailable([...available, column]);
    }
  };

  const folderData = [
    {
      name: "Timesheet",
      itemCount: "4 Items",
      createdBy: "David Adress",

      lastModified: "11/4/2024 10:30 AM",
      lastRun: "11/4/2024 10:30 AM",
      deliveryMethod: "Email",
    },
    {
      name: "Inservice",
      itemCount: "4 Items",
      createdBy: "David Adress",

      lastModified: "12/3/2024 3:30 AM",
      lastRun: "12/3/2024 3:30 AM",
      deliveryMethod: "FTP",
    },
    {
      name: "1234567890",
      link: "report-main",
      itemCount: "",
      createdBy: "David Adress",

      lastModified: "7/3/2024 6:30 AM",
      lastRun: "7/3/2024 6:30 AM",
      deliveryMethod: "FTP",
    },
  ];

  const timesheetReports = [
    {
      name: "Caregiver Report",
      link: "report-main",
      createdBy: "David Adress",
      createdAt: "3/4/2024 12:30 AM",
      lastModified: "3/4/2024 12:30 AM",
      lastRun: "3/4/2024 12:30 AM",
      deliveryMethod: "FTP",
    },
    {
      name: "Incident Report",
      link: "incident-report",
      createdBy: "David Adress",
      createdAt: "3/4/2024 12:30 AM",
      lastModified: "9/10/2024 12:30 PM",
      lastRun: "9/10/2024 12:30 PM",
      deliveryMethod: "Email",
    },
  ];

  const foldersData1 = [
    {
      type: "folder",
      name: "Timesheet",
      itemCount: "4 Items",
      createdBy: "David Adress",

      lastModified: "11/4/2024 10:30 AM",
      lastRun: "11/4/2024 10:30 AM",
      deliveryMethod: "Email",
    },
    {
      type: "folder",
      name: "Inservice",
      itemCount: "4 Items",
      createdBy: "David Adress",

      lastModified: "12/3/2024 3:30 AM",
      lastRun: "12/3/2024 3:30 AM",
      deliveryMethod: "FTP",
      iconClass: "text-yellow-500",
    },
    {
      type: "file",
      name: "Incident Report",
      link: "incident-report",
      createdBy: "David Adress",
      lastModified: "9/10/2024 12:30 PM",
      lastRun: "9/10/2024 12:30 PM",
      deliveryMethod: "Email",
    },
  ];

  const filesData2 = [
    {
      type: "folder",
      name: "Caregiver",
      itemCount: "3 Items",
      createdBy: "David Adress",
      createdAt: "3/4/2024 12:30 AM",
      lastModified: "11/4/2024 10:30 AM",
      lastRun: "11/4/2024 10:30 AM",
      deliveryMethod: "Email",
    },
    {
      type: "file",
      name: "Agency",
      link: "report-main",
      createdBy: "David Adress",
      createdAt: "3/4/2024 12:30 AM",
      lastModified: "3/4/2024 12:30 AM",
      lastRun: "3/4/2024 12:30 AM",
      deliveryMethod: "FTP",
    },
    {
      type: "file",
      name: "Caregivers Report",
      link: "report-main",
      createdBy: "David Adress",
      createdAt: "3/4/2024 12:30 AM",
      lastModified: "7/3/2024 6:30 AM",
      lastRun: "7/3/2024 6:30 AM",
      deliveryMethod: "FTP",
    },
  ];

  const caregiverReports = [
    {
      name: "Caregiver Report",
      link: "report-main",
      createdBy: "David Adress",
      createdAt: "3/4/2024 12:30 AM",
      lastModified: "3/4/2024 12:30 AM",
      lastRun: "3/4/2024 12:30 AM",
      deliveryMethod: "FTP",
    },
    {
      name: "Incident Report",
      link: "incident-report",
      createdBy: "David Adress",
      createdAt: "3/4/2024 12:30 AM",
      lastModified: "9/10/2024 12:30 PM",
      lastRun: "9/10/2024 12:30 PM",
      deliveryMethod: "Email",
    },
    {
      name: "Patient Report",
      link: "report-main",
      createdBy: "David Adress",
      createdAt: "3/4/2024 12:30 AM",
      lastModified: "7/3/2024 6:30 AM",
      lastRun: "7/3/2024 6:30 AM",
      deliveryMethod: "FTP",
    },
  ];

  return (
    <>
      <UseTitle formattedTitle="Reports Ai Analysis" />
      <div className="main-content">
        <div className="page-content">
          <div className="row  margin-top-navigation">
            <div className=" d-sm-flex justify-content-between align-items-center mt-3 mb-0">
              <h5 className="mb-0 fw-600">Report</h5>
              <div className=" mt-sm-0 mt-3 d-flex gap-1 text-right">
                <button
                  className="btn btn-warning btn-warning-new"
                  role="button"
                  data-bs-toggle="modal"
                  data-bs-target="#createFileModal"
                >
                  <i className="ri-add-line label-icon align-middle fs-14" />
                  <span className="font-w400">Create Folder</span>
                </button>
                <Link
                  className="btn btn-primary btn-primary-new"
                  to="/admin/reports-ai-analysis/view"
                >
                  <i className="ri-folder-add-line label-icon align-middle fs-14" />
                  <span className="font-w400">Create Report</span>
                </Link>
              </div>
            </div>
          </div>
          <div
            className="modal fade"
            id="createFileModal"
            tabIndex={-1}
            aria-labelledby="createFileModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0">
                <div className="modal-header p-3">
                  <h1 className="modal-title fs-5" id="createFileModalLabel">
                    Create New Folder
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
                    <div className="input-field">
                      <label htmlFor="true" className="form-label">
                        Folder Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Folder Name"
                      />
                    </div>
                  </form>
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
                    Create Folder
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* search box */}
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
                <div className="grid-list-btns">
                  <div className="btn-group">
                    <button
                      className="btn-list btn btn-sm btn-outline-secondary active"
                      id="btn-list"
                    >
                      <FaListUl />
                    </button>
                    <button
                      className="btn-grid btn btn-sm btn-outline-secondary outline-none"
                      id="btn-grid"
                    >
                      <FaThLarge />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="modal fade z-[999999]"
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

                  <div className="column_chooser">
                    <div className="row">
                      {/* Available Columns Section */}
                      <div className="col-md-6">
                        <div className="dropzone">
                          <h6 className="text-uppercase mb-3">
                            Available Columns
                          </h6>
                          {available.map((column, index) => (
                            <div key={index} className="card-wrapper">
                              <div
                                className="card"
                                onClick={() => moveCard(column, true)}
                              >
                                <span>{column}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Selected Columns Section */}
                      <div className="col-md-6">
                        <div className="dropzone">
                          <h6 className="text-uppercase mb-3">
                            Selected Columns
                          </h6>
                          {selected.map((column, index) => (
                            <div key={index} className="card-wrapper">
                              <div
                                className="card"
                                onClick={() => moveCard(column, false)}
                              >
                                <span>{column}</span>
                              </div>
                            </div>
                          ))}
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
          {/* tabs */}
          <div className="row mt-2">
            <div className="col-xl-12">
              <ul className="nav nav-underline" id="reportTab" role="tablist">
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link active"
                    id="report-all-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#report-all-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="report-all-tab-pane"
                    aria-selected="true"
                  >
                    All
                  </button>
                </li>
                <li className="nav-item" role="presentation">
                  <button
                    className="nav-link"
                    id="report-schld-tab"
                    data-bs-toggle="tab"
                    data-bs-target="#report-schld-tab-pane"
                    type="button"
                    role="tab"
                    aria-controls="report-schld-tab-pane"
                    aria-selected="false"
                  >
                    Scheduled
                  </button>
                </li>
              </ul>
            </div>
          </div>
          {/* tabs content */}
          <div className="row">
            <div className="col-xl-12">
              <div className="card mb-2 h-inherit">
                <div className="card-body p-2">
                  <div className="tab-content" id="reportTabContent">
                    <div
                      className="tab-pane fade show active"
                      id="report-all-tab-pane"
                      role="tabpanel"
                      aria-labelledby="report-all-tab"
                      tabIndex={0}
                    >
                      <div className=" card-folders">
                        {/* Folders Container */}
                        <div className="card-body" id="foldersGroup">
                          <ol className="breadcrumb">
                            <li className="breadcrumb-item active">
                              <i className="fa fa-folder" />
                              Folders
                            </li>
                          </ol>
                          <div
                            id="main-folders"
                            className="d-flex align-items-stretch flex-wrap overflow-auto flex-column"
                          >
                            <div className="folder-head d-none">
                              <div className="folder-icon"></div>
                              <div className="folder-con">
                                <div className="folder-name">Name</div>
                                <p className="mb-0 text-muted folder-details item-count">
                                  Size
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Created By
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Modified
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Run
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Delivery Method
                                </p>
                                <div className="mb-0 text-muted folder-details file-actions text-center">
                                  Action
                                </div>
                              </div>
                            </div>

                            {foldersData1.map((item, index) => (
                              <div key={index} className="d-inline-flex item">
                                <button className="folder-container">
                                  <div className="folder-icon">
                                    <FaFolder
                                      className={item.iconClass || ""}
                                    />
                                  </div>
                                  <div className="folder-con">
                                    <div
                                      className="folder-name"
                                      data-bs-title={item.name}
                                    >
                                      {item.link ? (
                                        <Link to={item.link}>{item.name}</Link>
                                      ) : (
                                        item.name
                                      )}
                                    </div>

                                    <p className="mb-0 text-muted folder-details item-count">
                                      {item.itemCount}
                                    </p>

                                    <p className="mb-0 text-muted folder-details">
                                      {item.createdBy}
                                    </p>

                                    <p className="mb-0 text-muted folder-details">
                                      {item.lastModified}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {item.lastRun}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {item.deliveryMethod}
                                    </p>
                                    <div className="mb-0 text-muted folder-details file-actions">
                                      <Link
                                        to={item.link || "#"}
                                        className="btn btn-warning btn-warning-new btn-sm me-1"
                                        data-tooltip="View"
                                      >
                                        <i className="ri-eye-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        type="button"
                                        className="btn btn-primary btn-primary-new btn-sm me-1"
                                        data-tooltip="Edit"
                                      >
                                        <i className="ri-edit-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        type="button"
                                        className="btn btn-danger btn-danger-new btn-sm"
                                        data-tooltip="Delete"
                                      >
                                        <i className="ri-delete-bin-6-line label-icon align-middle" />
                                      </Link>
                                    </div>
                                  </div>
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="card-body d-none" id="filesGroup">
                          <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                              <Link to="#" id="backToFolders">
                                <i className="fa fa-folder" /> Folders
                              </Link>
                            </li>
                            <li className="breadcrumb-item active">
                              Timesheet Report
                            </li>
                          </ol>

                          <div
                            id="main-files"
                            className="d-flex align-items-stretch flex-wrap overflow-auto flex-column"
                          >
                            <div className="folder-head d-none">
                              <div className="folder-icon"></div>
                              <div className="folder-con">
                                <div className="folder-name">Name</div>
                                <p className="mb-0 text-muted folder-details item-count">
                                  Size
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Created By
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Modified
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Run
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Delivery Method
                                </p>
                                <div className="mb-0 text-muted folder-details file-actions text-center">
                                  Action
                                </div>
                              </div>
                            </div>

                            {filesData2.map((item, index) => (
                              <div key={index} className="d-inline-flex item">
                                <button className="folder-container">
                                  <div className="folder-icon">
                                    <FaFolder />
                                  </div>
                                  <div className="folder-con">
                                    <div
                                      className="folder-name"
                                      data-bs-title={item.name}
                                    >
                                      {item.link ? (
                                        <Link to={item.link}>{item.name}</Link>
                                      ) : (
                                        item.name
                                      )}
                                    </div>
                                    {item.itemCount && (
                                      <p className="mb-0 text-muted folder-details item-count">
                                        {item.itemCount}
                                      </p>
                                    )}
                                    <p className="mb-0 text-muted folder-details">
                                      {item.createdBy}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {item.createdAt}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {item.lastModified}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {item.lastRun}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {item.deliveryMethod}
                                    </p>
                                    <div className="mb-0 text-muted folder-details file-actions">
                                      <Link
                                        to={item.link || "#"}
                                        className="btn btn-warning btn-warning-new btn-sm me-1"
                                        data-tooltip="View"
                                      >
                                        <i className="ri-eye-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        type="button"
                                        className="btn btn-primary btn-primary-new btn-sm me-1"
                                        data-tooltip="Edit"
                                      >
                                        <i className="ri-edit-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        type="button"
                                        className="btn btn-danger btn-danger-new btn-sm"
                                        data-tooltip="Delete"
                                      >
                                        <i className="ri-delete-bin-6-line label-icon align-middle" />
                                      </Link>
                                    </div>
                                  </div>
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="card-body d-none" id="filesGroup1">
                          <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                              <Link to="#" id="backToFolders">
                                <i className="fa fa-folder" /> Folders
                              </Link>
                            </li>
                            <li className="breadcrumb-item">
                              <Link to="#" id="backToFolders1">
                                <i className="fa fa-folder" /> Timesheet Report
                              </Link>
                            </li>
                            <li className="breadcrumb-item active">
                              Caregiver
                            </li>
                          </ol>

                          <div
                            id="main-files1"
                            className="d-flex align-items-stretch flex-wrap flex-column overflow-auto"
                          >
                            <div className="folder-head d-none">
                              <div className="folder-icon"></div>
                              <div className="folder-con">
                                <div className="folder-name">Name</div>
                                <p className="mb-0 text-muted folder-details item-count">
                                  Size
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Created By
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Modified
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Run
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Delivery Method
                                </p>
                                <div className="mb-0 text-muted folder-details file-actions text-center">
                                  Action
                                </div>
                              </div>
                            </div>

                            {currentRecords.map((report, index) => (
                              <div key={index} className="d-inline-flex item">
                                <button className="file-container">
                                  <div className="folder-icon">
                                    <FaFolder />
                                  </div>
                                  <div className="folder-con">
                                    <div
                                      className="folder-name"
                                      data-bs-title={report.name}
                                    >
                                      <Link to={report.link}>
                                        {report.name}
                                      </Link>
                                    </div>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.createdBy}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.createdAt}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.lastModified}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.lastRun}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.deliveryMethod}
                                    </p>
                                    <div className="mb-0 text-muted folder-details file-actions">
                                      <Link
                                        to={report.link}
                                        className="btn btn-warning btn-warning-new btn-sm me-1"
                                        data-tooltip="View"
                                      >
                                        <i className="ri-eye-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        type="button"
                                        className="btn btn-primary btn-primary-new btn-sm me-1"
                                        data-tooltip="Edit"
                                      >
                                        <i className="ri-edit-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        type="button"
                                        className="btn btn-danger btn-danger-new btn-sm"
                                        data-tooltip="Delete"
                                      >
                                        <i className="ri-delete-bin-6-line label-icon align-middle" />
                                      </Link>
                                    </div>
                                  </div>
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        {/* End Files Container */}
                        <div className="align-items-center pt-2 px-3 justify-content-between row text-center text-sm-start">
                          <div className="col-sm">
                            <div className="text-muted">
                              Showing <span className="fw-semibold">5</span> of{" "}
                              <span className="fw-semibold">25</span>
                              Results
                            </div>
                          </div>
                          <Pagination
                            data={caregiverReports}
                            recordsPerPage={5}
                            setCurrentRecords={setCurrentRecords}
                          />
                        </div>
                      </div>
                    </div>
                    <div
                      className="tab-pane fade"
                      id="report-schld-tab-pane"
                      role="tabpanel"
                      aria-labelledby="report-schld-tab"
                      tabIndex={0}
                    >
                      <div className=" card-folders">
                        {/* Folders Container */}
                        <div className="card-body" id="foldersGroup2">
                          <ol className="breadcrumb">
                            <li className="breadcrumb-item active">Folders</li>
                          </ol>

                          <div
                            id="main-folders2"
                            className="d-flex align-items-stretch flex-wrap overflow-auto flex-column"
                          >
                            <div className="folder-head d-none">
                              <div className="folder-icon"></div>
                              <div className="folder-con">
                                <div className="folder-name">Name</div>
                                <p className="mb-0 text-muted folder-details item-count">
                                  Size
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Created By
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Modified
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Run
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Delivery Method
                                </p>
                                <div className="mb-0 text-muted folder-details file-actions text-center">
                                  Action
                                </div>
                              </div>
                            </div>

                            {folderData.map((folder, index) => (
                              <div key={index} className="d-inline-flex item">
                                <button className="folder-container">
                                  <div className="folder-icon">
                                    <FaFolder />
                                  </div>
                                  <div className="folder-con">
                                    <div
                                      className="folder-name"
                                      data-bs-title={folder.name}
                                    >
                                      {folder.link ? (
                                        <Link to={folder.link}>
                                          {folder.name}
                                        </Link>
                                      ) : (
                                        folder.name
                                      )}
                                    </div>
                                    <p className="mb-0 text-muted folder-details">
                                      {folder.itemCount}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {folder.createdBy}
                                    </p>

                                    <p className="mb-0 text-muted folder-details">
                                      {folder.lastModified}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {folder.lastRun}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {folder.deliveryMethod}
                                    </p>
                                    <div className="mb-0 text-muted folder-details file-actions">
                                      <Link
                                        className="btn btn-warning btn-warning-new btn-sm me-1"
                                        data-tooltip="View"
                                      >
                                        <i className="ri-eye-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        className="btn btn-primary btn-primary-new btn-sm me-1"
                                        data-tooltip="Edit"
                                      >
                                        <i className="ri-edit-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        className="btn btn-danger btn-danger-new btn-sm"
                                        data-tooltip="Delete"
                                      >
                                        <i className="ri-delete-bin-6-line label-icon align-middle" />
                                      </Link>
                                    </div>
                                  </div>
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="card-body d-none" id="filesGroup-sche">
                          <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                              <Link to="#" id="backToFolders-sche">
                                <i className="fa fa-folder" /> Folders
                              </Link>
                            </li>
                            <li className="breadcrumb-item active">
                              Timesheet Report
                            </li>
                          </ol>

                          <div
                            id="main-files-schedule"
                            className="d-flex align-items-stretch flex-wrap overflow-auto flex-column"
                          >
                            <div className="folder-head d-none">
                              <div className="folder-icon"></div>
                              <div className="folder-con">
                                <div className="folder-name">Name</div>
                                <p className="mb-0 text-muted folder-details item-count">
                                  Size
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Created By
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Modified
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Last Run
                                </p>
                                <p className="mb-0 text-muted folder-details">
                                  Delivery Method
                                </p>
                                <div className="mb-0 text-muted folder-details file-actions" />
                              </div>
                            </div>

                            {currentRecords.map((report, index) => (
                              <div key={index} className="d-inline-flex item">
                                <button className="file-container">
                                  <div className="folder-icon">
                                    <FaFolder />
                                  </div>
                                  <div className="folder-con">
                                    <div
                                      className="folder-name"
                                      data-bs-title={report.name}
                                    >
                                      <Link to={report.link}>
                                        {report.name}
                                      </Link>
                                    </div>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.createdBy}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.createdAt}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.lastModified}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.lastRun}
                                    </p>
                                    <p className="mb-0 text-muted folder-details">
                                      {report.deliveryMethod}
                                    </p>
                                    <div className="mb-0 text-muted folder-details file-actions">
                                      <Link
                                        to={report.link}
                                        className="btn btn-warning btn-warning-new btn-sm me-1"
                                        data-tooltip="View"
                                      >
                                        <i className="ri-eye-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        type="button"
                                        className="btn btn-primary btn-primary-new btn-sm me-1"
                                        data-tooltip="Edit"
                                      >
                                        <i className="ri-edit-line label-icon align-middle" />
                                      </Link>
                                      <Link
                                        type="button"
                                        className="btn btn-danger btn-danger-new btn-sm"
                                        data-tooltip="Delete"
                                      >
                                        <i className="ri-delete-bin-6-line label-icon align-middle" />
                                      </Link>
                                    </div>
                                  </div>
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="align-items-center pt-2 px-3 justify-content-between row text-center text-sm-start">
                          <div className="col-sm">
                            <div className="text-muted">
                              Showing <span className="fw-semibold">3</span> of{" "}
                              <span className="fw-semibold">25</span>
                              Results
                            </div>
                          </div>
                          <Pagination
                            data={timesheetReports}
                            recordsPerPage={2}
                            setCurrentRecords={setCurrentRecords}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
