
import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Pagination from '../../Components/Pagination/Pagination';
import UseTitle from '../../../Utility/UseTitle/UseTitle';

export default function VisitVerification() {


    const [isOpen, setIsOpen] = useState(false);
    const [currentRecords, setCurrentRecords] = useState([]);

    const toggleAccordion = () => {
        setIsOpen(!isOpen);
    };

    const tableData = [
        {
            patientName: "Michael Johnson",
            admissionID: "23456",
            caregiverName: "Sarah Johnson",
            caregiverCode: "23456",
            visitDateRange: "11/8-11/14",
            designatedRepresentative: "-",
            sent: "11/15 2:30 PM",
            completed: "11/16 2:30 PM",
        },


    ];


    return (
        <>

<UseTitle formattedTitle="Preview | Visit Verifications" />
            <div className="main-content">
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="card mt-3 mb-3">
                            <div className="card-body accordion accordion-flush p-0 filter-block-list" id="accordionFlushExample">
                                <div className="accordion-item">
                                    <div className="accordion-header" id="flush-heading1">
                                        <button
                                            className="accordion-button p-2 collapsed pading-filter-heading border"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#flush-collapse1"
                                            aria-expanded="false"
                                            aria-controls="flush-collapse1"
                                        >
                                            <h5 className="mb-0">Filter</h5>
                                        </button>
                                    </div>
                                    <div
                                        id="flush-collapse1"
                                        className="accordion-collapse visible collapse"
                                        aria-labelledby="flush-heading2"
                                        data-bs-parent="#accordionFlushExample"
                                    >
                                        <div className="accordion-body">
                                            <div className="row gy-2">
                                                <div className="col-xxl-3 col-md-6">
                                                    <div>
                                                        <label htmlFor="admissionId" className="form-label mb-0">
                                                            Admission ID
                                                        </label>
                                                        <input type="text" className="form-control form-control-sm w-100 w-100" id="admissionId" />
                                                    </div>
                                                </div>
                                                <div className="col-xxl-3 col-md-6">
                                                    <div>
                                                        <label htmlFor="patientName" className="form-label mb-0">
                                                            Patient Name
                                                        </label>
                                                        <input type="text" className="form-control form-control-sm w-100 w-100" id="patientName" />
                                                    </div>
                                                </div>
                                                <div className="col-xxl-3 col-md-6">
                                                    <div>
                                                        <label htmlFor="caregiverCode" className="form-label mb-0">
                                                            Caregiver Code
                                                        </label>
                                                        <input type="text" className="form-control form-control-sm w-100 w-100" id="caregiverCode" />
                                                    </div>
                                                </div>
                                                <div className="col-xxl-3 col-md-6">
                                                    <div>
                                                        <label htmlFor="caregiverName" className="form-label mb-0">
                                                            Caregiver Name
                                                        </label>
                                                        <input type="text" className="form-control form-control-sm w-100 w-100" id="caregiverName" />
                                                    </div>
                                                </div>
                                                <div className="col-xxl-3 col-md-6">
                                                    <div>
                                                        <label htmlFor="visitDateRange" className="form-label mb-0">
                                                            Visit Date Range
                                                        </label>
                                                        <input type="date" className="form-control form-control-sm w-100 w-100" id="visitDateRange" />
                                                    </div>
                                                </div>
                                                <div className="col-xxl-3 col-md-6">
                                                    <div>
                                                        <label htmlFor="designatedRepresentative" className="form-label mb-0">
                                                            Designated Representative
                                                        </label>
                                                        <input
                                                            type="text"
                                                            className="form-control form-control-sm w-100 w-100"
                                                            id="designatedRepresentative"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-xxl-2 col-md-6">
                                                    <div className="pt-lg-mn-18">
                                                        <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13 me-1">
                                                            Filter
                                                        </button>
                                                        <button type="submit" className="btn btn-sm btn-danger btn-danger-new fs-13">
                                                            Reset
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="p-0">
                            <div className="col-xl-12">
                                <div className="card mb-2">
                                    <div className="card-body p-2">
                                        <div className="live-preview">
                                            <div className="table-responsive">
                                                <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th className="text-start">Patient Name</th>
                                                            <th className="text-start">Admission ID</th>
                                                            <th className="text-start">Caregiver Name</th>
                                                            <th className="text-start">Caregiver Code</th>
                                                            <th className="text-start">Visit Date Range</th>
                                                            <th className="text-start">Designated Representative</th>
                                                            <th className="text-start">Sent</th>
                                                            <th className="text-start">Completed</th>
                                                            <th className="text-center" width="118px" min-width="118px">
                                                                Commands
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {currentRecords.map((row, index) => (
                                                            <tr key={index}>
                                                                <td className="text-start">{row.patientName}</td>
                                                                <td className="text-start">{row.admissionID}</td>
                                                                <td className="text-start">{row.caregiverName}</td>
                                                                <td className="text-start">{row.caregiverCode}</td>
                                                                <td className="text-start">{row.visitDateRange}</td>
                                                                <td className="text-center">{row.designatedRepresentative}</td>
                                                                <td className="text-start">{row.sent}</td>
                                                                <td className="text-start">{row.completed}</td>
                                                                <td className="sm-btn text-center">
                                                                    <Link
                                                                        type="button"
                                                                        className="btn btn-warning btn-warning-new btn-sm me-1 btn-send"
                                                                        
                                                                        data-tooltip="Send"
                                                                    >
                                                                        <i className="ri-send-plane-line label-icon align-middle" />
                                                                    </Link>
                                                                    <Link
                                                                        to="/admin/visit-verifications/preview"
                                                                        className="btn btn-info btn-info-new btn-sm me-1 btn-view"
                                                                        
                                                                        data-tooltip="View"
                                                                    >
                                                                        <i className="ri-eye-line align-middle" />
                                                                    </Link>
                                                                    <Link
                                                                        type="button"
                                                                        className="btn btn-primary btn-primary-new btn-sm btn-log"
                                                                        
                                                                        data-tooltip="Download"
                                                                    >
                                                                        <i className="ri-download-line" />
                                                                    </Link>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-4">
                            <div className="col-sm">
                                <div className="text-muted">Showing <span className="fw-semibold">3</span> of <span className="fw-semibold">25</span> Results
                                </div>
                            </div>
                            <Pagination data={tableData} recordsPerPage={2} setCurrentRecords={setCurrentRecords} />
                        </div>
                    </div>
                </div>
            </div>


        </>
    )
}
