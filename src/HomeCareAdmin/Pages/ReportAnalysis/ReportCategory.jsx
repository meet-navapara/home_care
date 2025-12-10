
import React from 'react'
import { Link } from 'react-router-dom'
import UseTitle from '../../../Utility/UseTitle/UseTitle'

export default function ReportCategory() {
    return (
        <>
<UseTitle formattedTitle="Reports Category | Reports Ai Analysis" />
            <div className="container mt-28 mb-16">
                <div className="report-cate-container">
                    <div className="text-center">
                        <div className="row justify-content-center">
                            <div className="col-md-8">
                                <div className="card report-cate-wrap">
                                    <div className="card-body ">
                                        <div className="row justify-content-center">
                                            <div className="col-sm-4">
                                                <div className="report-card">
                                                    <input type="radio" name="report" className="w-100 h-100 position-absolute opacity-0" id="customCheck3" />
                                                    <div className="card timesheet-discipline-green p-0">
                                                        <div className="card-body">
                                                            <div className="d-flex align-items-center justify-content-center bg-white rounded-circle p-2 mb-3 mx-auto w-[60px] h-[60px]">
                                                                <i className="ri-building-line fs-24" />
                                                            </div>
                                                            <h5 className="card-title fs-18 mb-0">Agency/Offices</h5>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <div className="report-card">
                                                    <input type="radio" name="report" className="w-100 h-100 position-absolute opacity-0" id="customCheck1" />
                                                    <div className="card timesheet-discipline-danger p-0">
                                                        <div className="card-body">
                                                            <div className="d-flex align-items-center justify-content-center bg-white rounded-circle p-2 mb-3 mx-auto h-[60px] w-[60px]" >
                                                                <i className="ri-group-line fs-24" />
                                                            </div>
                                                            <h5 className="card-title fs-18 mb-0">Caregivers</h5>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <div className="report-card">
                                                    <input type="radio" name="report" className="w-100 h-100 position-absolute opacity-0" id="customCheck5" />
                                                    <div className="card timesheet-discipline-green p-0">
                                                        <div className="card-body">
                                                            <div className="d-flex align-items-center justify-content-center bg-white rounded-circle p-2 mb-3 mx-auto h-[60px] w-[60px]" >
                                                                <i className="ri-hotel-bed-line fs-24" />
                                                            </div>
                                                            <h5 className="card-title fs-18 mb-0">Patients</h5>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <div className="report-card">
                                                    <input type="radio" name="report" className="w-100 h-100 position-absolute opacity-0" id="customCheck4" />
                                                    <div className="card timesheet-discipline-danger p-0">
                                                        <div className="card-body">
                                                            <div className="d-flex align-items-center justify-content-center bg-white rounded-circle p-2 mb-3 mx-auto h-[60px] w-[60px]" >
                                                                <i className="ri-time-line fs-24" />
                                                            </div>
                                                            <h5 className="card-title fs-18 mb-0">Schedule/Visits</h5>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <div className="report-card">
                                                    <input type="radio" name="report" className="w-100 h-100 position-absolute opacity-0" id="customCheck2" />
                                                    <div className="card timesheet-discipline-green p-0">
                                                        <div className="card-body">
                                                            <div className="d-flex align-items-center justify-content-center bg-white rounded-circle p-2 mb-3 mx-auto h-[60px] w-[60px]" >
                                                                <i className="ri-money-dollar-circle-line fs-24" />
                                                            </div>
                                                            <h5 className="card-title fs-18 mb-0">Invoices/Payments</h5>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <div className="report-card">
                                                    <input type="radio" name="report" className="w-100 h-100 position-absolute opacity-0" id="customCheck6" />
                                                    <div className="card timesheet-discipline-danger p-0">
                                                        <div className="card-body">
                                                            <div className="d-flex align-items-center justify-content-center bg-white rounded-circle p-2 mb-3 mx-auto h-[60px] w-[60px]" >
                                                                <i className="ri-survey-line fs-24" />
                                                            </div>
                                                            <h5 className="card-title fs-18 mb-0">Compliance</h5>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-sm-4">
                                                <div className="report-card">
                                                    <input type="radio" name="report" className="w-100 h-100 position-absolute opacity-0" id="customCheck7" />
                                                    <div className="card timesheet-discipline-danger p-0">
                                                        <div className="card-body">
                                                            <div className="d-flex align-items-center justify-content-center bg-white rounded-circle p-2 mb-3 mx-auto h-[60px] w-[60px]" >
                                                                <i className="ri-file-list-line fs-24" />
                                                            </div>
                                                            <h5 className="card-title fs-18 mb-0">Contracts/Payers </h5>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card p-3 mb-2 bg-light">
                                            <div className="row align-items-end">
                                                <div className="col-8 pe-0">
                                                    <div className="text-start">
                                                        <label htmlFor>Report Type</label>
                                                        <select name id className="form-select">
                                                            <option value selected>Select Type</option>
                                                            <option value>Tabular </option>
                                                            <option value>Graph </option>
                                                            <option value>Dashboard </option>
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="col-4">
                                                    <div className="text-end">
                                                        <Link to="report-main" className="btn btn-primary btn-primary-new me-2">Preview</Link>
                                                        <button type="button" className="btn btn-warning btn-warning-new" data-bs-toggle="modal" data-bs-target="#saveReportModal"><span className="text-white">Save Report</span></button>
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
            </div>

            {/* Save report modal */}
            <div className="modal fade zoomIn save-report-modal p-20" id="saveReportModal" tabIndex={-1} aria-labelledby="createFolderModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-md">
                    <div className="modal-content border-0">
                        <div className="modal-header p-3 bg-success-subtle brn-bg">
                            <h5 className="modal-title" id="#">Save Report</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" id="addFolderBtn-close" aria-label="Close" />
                        </div>
                        <div className="modal-body p-3">
                            {/* search box */}
                            <div className="row">
                                <div className="col-xl-12 text-end mt-2 mb-1">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="search-filter">
                                            <form action="#">
                                                <div className="input-group search-area">
                                                    <input type="text" className="form-control" placeholder="Search" />
                                                    <button type="submit" className="btn py-1"><i className="ri-search-line fs-20 text-muted" /></button>
                                                </div>
                                            </form>
                                        </div>
                                        <div className="grid-list-btns">
                                            <div className="btn-group">
                                                <button className="btn-list btn btn-sm btn-outline-secondary active" id="btn-list"><i className="fa fa-th-list fa-lg" /></button>
                                                <button className="btn-grid btn btn-sm btn-outline-secondary outline-none" id="btn-grid"><i className="fa fa-th-large fa-lg" /></button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                           
                            <div className="row mt-2">
                                <div className="col-xl-12">
                                    <ul className="nav nav-underline" id="reportTab" role="tablist">
                                        <li className="nav-item" role="presentation">
                                            <button className="nav-link active" id="report-all-tab" data-bs-toggle="tab" data-bs-target="#report-all-tab-pane" type="button" role="tab" aria-controls="report-all-tab-pane" aria-selected="true">All</button>
                                        </li>
                                        <li className="nav-item" role="presentation">
                                            <button className="nav-link" id="report-schld-tab" data-bs-toggle="tab" data-bs-target="#report-schld-tab-pane" type="button" role="tab" aria-controls="report-schld-tab-pane" aria-selected="false">Scheduled</button>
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
                                                <div className="tab-pane fade show active" id="report-all-tab-pane" role="tabpanel" aria-labelledby="report-all-tab" tabIndex={0}>
                                                    <div className=" card-folders">
                                                        {/* Folders Container */}
                                                        <div className="card-body" id="foldersGroup">
                                                            <ol className="breadcrumb">
                                                                <li className="breadcrumb-item active"><i className="fa fa-folder" />&nbsp;
                                                                    Folders</li>
                                                            </ol>
                                                            <div id="main-folders" className="d-flex align-items-stretch flex-wrap overflow-auto flex-column">
                                                                <div className="folder-head d-none">
                                                                    <div className="select-folder-checkbox me-3">&nbsp; &nbsp; &nbsp;</div>
                                                                    <div className="folder-icon">
                                                                    </div>
                                                                    <div className="folder-con">
                                                                        <div className="folder-name">Name</div>
                                                                        <p className="mb-0 text-muted folder-details item-count">Size</p>
                                                                        <p className="mb-0 text-muted folder-details">Created By</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Modified</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Run</p>
                                                                        <p className="mb-0 text-muted folder-details">Delivery Method</p>
                                                                        <div className="mb-0 text-muted folder-details file-actions text-center">Action</div>
                                                                    </div>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Timesheet">Timesheet</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Inservice">Inservice</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/3/2024 3:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Survey">Survey</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="PTO System">PTO System</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/12/2024 12:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Onboarding">Onboarding</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 3/4/2024 12:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Caregiver">Caregiver</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Patient">Patient</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/3/2024 3:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {/* End Folders Container */}
                                                        {/* Folders Container level 2*/}
                                                        <div className="card-body d-none" id="filesGroup">
                                                            <ol className="breadcrumb">
                                                                <li className="breadcrumb-item"><Link to="#" id="backToFolders"><i className="fa fa-folder" />&nbsp; Folders</Link></li>
                                                                <li className="breadcrumb-item active">Timesheet Report</li>
                                                            </ol>
                                                            <div id="main-files" className="d-flex align-items-stretch flex-wrap overflow-auto flex-column ">
                                                                <div className="folder-head d-none">
                                                                    <div className="select-folder-checkbox me-3">&nbsp; &nbsp; &nbsp;</div>
                                                                    <div className="folder-icon">
                                                                    </div>
                                                                    <div className="folder-con">
                                                                        <div className="folder-name">Name</div>
                                                                        <p className="mb-0 text-muted folder-details item-count">Size</p>
                                                                        <p className="mb-0 text-muted folder-details">Created By</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Modified</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Run</p>
                                                                        <p className="mb-0 text-muted folder-details">Delivery Method</p>
                                                                        <div className="mb-0 text-muted folder-details file-actions text-center">Action</div>
                                                                    </div>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Caregiver">Caregiver</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Onboarding">Onboarding</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 3/4/2024 12:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Patient">Patient</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/3/2024 3:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Caregiver">Caregiver</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">3 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 3/4/2024 12:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Survey">Survey</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="PTO System">PTO System</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/12/2024 12:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {/* Folders Container level 3 */}
                                                        <div className="card-body d-none" id="filesGroup1">
                                                            <ol className="breadcrumb">
                                                                <li className="breadcrumb-item"><Link to="#" id="backToFolders"><i className="fa fa-folder" />&nbsp; Folders</Link></li>
                                                                <li className="breadcrumb-item"><Link to="#" id="backToFolders1"><i className="fa fa-folder" />&nbsp; Timesheet Report</Link></li>
                                                                <li className="breadcrumb-item active">Caregiver</li>
                                                            </ol>
                                                            <div id="main-files1" className="d-flex align-items-stretch flex-wrap flex-column overflow-auto">
                                                                <div className="folder-head d-none">
                                                                    <div className="select-folder-checkbox me-3">&nbsp; &nbsp; &nbsp;</div>
                                                                    <div className="folder-icon">
                                                                    </div>
                                                                    <div className="folder-con">
                                                                        <div className="folder-name">Name</div>
                                                                        <p className="mb-0 text-muted folder-details item-count">Size</p>
                                                                        <p className="mb-0 text-muted folder-details">Created By</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Modified</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Run</p>
                                                                        <p className="mb-0 text-muted folder-details">Delivery Method</p>
                                                                        <div className="mb-0 text-muted folder-details file-actions text-center">Action</div>
                                                                    </div>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Inservice">Inservice</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/3/2024 3:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Timesheet">Timesheet</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Inservice">Inservice</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/3/2024 3:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Survey">Survey</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="PTO System">PTO System</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/12/2024 12:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Onboarding">Onboarding</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 3/4/2024 12:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Caregiver">Caregiver</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Patient">Patient</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/3/2024 3:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {/* End Files Container */}
                                                        <div className="align-items-center pt-2 px-3 justify-content-between row text-center text-sm-start">
                                                            <div className="col-sm">
                                                                <div className="text-muted">
                                                                    Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">25</span>
                                                                    Results
                                                                </div>
                                                            </div>
                                                            <div className="col-sm-auto  mt-3 mt-sm-0">
                                                                <ul className="pagination pagination-separated pagination-sm mb-0 justify-content-center">
                                                                    <li className="page-item disabled">
                                                                        <Link to="#" className="page-link">←</Link>
                                                                    </li>
                                                                    <li className="page-item">
                                                                        <Link to="#" className="page-link">1</Link>
                                                                    </li>
                                                                    <li className="page-item active">
                                                                        <Link to="#" className="page-link">2</Link>
                                                                    </li>
                                                                    <li className="page-item">
                                                                        <Link to="#" className="page-link">3</Link>
                                                                    </li>
                                                                    <li className="page-item">
                                                                        <Link to="#" className="page-link">→</Link>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="tab-pane fade" id="report-schld-tab-pane" role="tabpanel" aria-labelledby="report-schld-tab" tabIndex={0}>
                                                    <div className=" card-folders">
                                                        {/* Folders Container */}
                                                        <div className="card-body" id="foldersGroup2">
                                                            <ol className="breadcrumb">
                                                                <li className="breadcrumb-item active"><i className="fa fa-folder" />&nbsp;
                                                                    Folders</li>
                                                            </ol>
                                                            <div id="main-folders2" className="d-flex align-items-stretch flex-wrap overflow-auto flex-column">
                                                                <div className="folder-head d-none">
                                                                    <div className="select-folder-checkbox me-3">&nbsp; &nbsp; &nbsp;</div>
                                                                    <div className="folder-icon">
                                                                    </div>
                                                                    <div className="folder-con">
                                                                        <div className="folder-name">Name</div>
                                                                        <p className="mb-0 text-muted folder-details item-count">Size</p>
                                                                        <p className="mb-0 text-muted folder-details">Created By</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Modified</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Run</p>
                                                                        <p className="mb-0 text-muted folder-details">Delivery Method</p>
                                                                        <div className="mb-0 text-muted folder-details file-actions text-center">Action</div>
                                                                    </div>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Timesheet">Timesheet</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 11/4/2024 10:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">Email</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Inservice">Inservice</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/3/2024 3:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {/* End Folders Container */}
                                                        {/* Folders Container level 2*/}
                                                        <div className="card-body d-none" id="filesGroup-sche">
                                                            <ol className="breadcrumb">
                                                                <li className="breadcrumb-item"><Link to="#" id="backToFolders-sche"><i className="fa fa-folder" />&nbsp; Folders</Link></li>
                                                                <li className="breadcrumb-item active">Timesheet Report</li>
                                                            </ol>
                                                            <div id="main-files-schedule" className="d-flex align-items-stretch flex-wrap overflow-auto flex-column">
                                                                <div className="folder-head d-none">
                                                                    <div className="select-folder-checkbox me-3">&nbsp; &nbsp; &nbsp;</div>
                                                                    <div className="folder-icon">
                                                                    </div>
                                                                    <div className="folder-con">
                                                                        <div className="folder-name">Name</div>
                                                                        <p className="mb-0 text-muted folder-details item-count">Size</p>
                                                                        <p className="mb-0 text-muted folder-details">Created By</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Modified</p>
                                                                        <p className="mb-0 text-muted folder-details">Last Run</p>
                                                                        <p className="mb-0 text-muted folder-details">Delivery Method</p>
                                                                        <div className="mb-0 text-muted folder-details file-actions" />
                                                                    </div>
                                                                </div>
                                                                <div className="d-inline-flex item">
                                                                    <button className="folder-container">
                                                                        <div className="select-folder-checkbox me-3"><input type="radio" name="folder" id /></div>
                                                                        <div className="folder-icon">
                                                                            <i className="fa fa-folder folder-icon-color" />
                                                                        </div>
                                                                        <div className="folder-con">
                                                                            <div className="folder-name"  data-tooltip="Inservice">Inservice</div>
                                                                            <p className="mb-0 text-muted folder-details item-count">4 Items</p>
                                                                            <p className="mb-0 text-muted folder-details"> David Adress</p>
                                                                            <p className="mb-0 text-muted folder-details"> 9/4/2024 11:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details"> 12/3/2024 3:30 AM</p>
                                                                            <p className="mb-0 text-muted folder-details">FTP</p>
                                                                            <div className="mb-0 text-muted folder-details file-actions">
                                                                                <Link type="button" className="btn btn-warning  btn-warning-new btn-sm me-1"  data-tooltip="View">
                                                                                    <i className=" ri-eye-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-primary  btn-primary-new btn-sm me-1"  data-tooltip="Edit">
                                                                                    <i className=" ri-edit-line label-icon align-middle" /></Link>
                                                                                <Link type="button" className="btn btn-danger  btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                    <i className=" ri-delete-bin-6-line label-icon align-middle" /></Link>
                                                                            </div>
                                                                        </div>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="align-items-center pt-2 px-3 justify-content-between row text-center text-sm-start">
                                                            <div className="col-sm">
                                                                <div className="text-muted">
                                                                    Showing <span className="fw-semibold">3</span> of <span className="fw-semibold">25</span>
                                                                    Results
                                                                </div>
                                                            </div>
                                                            <div className="col-sm-auto  mt-3 mt-sm-0">
                                                                <ul className="pagination pagination-separated pagination-sm mb-0 justify-content-center">
                                                                    <li className="page-item disabled">
                                                                        <Link to="#" className="page-link">←</Link>
                                                                    </li>
                                                                    <li className="page-item">
                                                                        <Link to="#" className="page-link">1</Link>
                                                                    </li>
                                                                    <li className="page-item active">
                                                                        <Link to="#" className="page-link">2</Link>
                                                                    </li>
                                                                    <li className="page-item">
                                                                        <Link to="#" className="page-link">3</Link>
                                                                    </li>
                                                                    <li className="page-item">
                                                                        <Link to="#" className="page-link">→</Link>
                                                                    </li>
                                                                </ul>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    {/* <p className="text-center mt-3">No Reports Available</p> */}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                             
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn8 text-white" data-bs-dismiss="modal">Cancel</button>
                            <Link to="report-main" className="btn btn-primary btn-primary-new">Save</Link>
                        </div>
                    </div>
                </div>
            </div>
            {/* End Page-content */}
            <footer className="footer text-center"  >
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-sm-12">
                            © Home Care Tool Box.
                        </div>
                    </div>
                </div>
            </footer>

            {/* end main content*/}



        </>
    )
}
