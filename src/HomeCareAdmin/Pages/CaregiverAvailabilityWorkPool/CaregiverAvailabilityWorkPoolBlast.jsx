
import React, { useState } from 'react'

import { Link } from 'react-router-dom'
import Pagination from '../../Components/Pagination/Pagination';
import UseTitle from '../../../Utility/UseTitle/UseTitle';

export default function CaregiverAvailabilityWorkPoolBlast() {

    const [currentRecords, setCurrentRecords] = useState([]);

    const messages = [
        { name: "Timesheet Needed", message: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", language: "English", date: "12/12/2024", sent: 50, failed: 100 },
        { name: "Visit Change", message: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", language: "France", date: "22/11/2024", sent: 60, failed: 80 },
        { name: "Compliance Needed", message: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", language: "English", date: "12/12/2024", sent: 40, failed: 80 },
        { name: "Timesheet Needed", message: "Lorem ipsum dolor sit amet consectetur adipisicing elit.", language: "France", date: "22/11/2024", sent: 65, failed: 54 },
    ];

    return (
        <>
   
<UseTitle formattedTitle="Blasts | Caregiver Availability Work Pool" />
 

            <div className="main-content">
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="card mb-2 mt-3">
                            <div className="card-body accordion accordion-flush sm-pad p-0 filter-block-list" id="accordionFlushExample">
                                <div className="accordion-item ">
                                    <div className="accordion-header" id="flush-heading1">
                                        <button className="accordion-button collapsed pading-filter-heading border p-2" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1">
                                            <h5 className="mb-0">Filter</h5>
                                        </button>
                                    </div>
                                    <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                                        <div className="accordion-body">
                                            <div className="row gy-1">
                                                <div className="col-xl-2 col-sm-6 mb-1">
                                                    <label className="mb-0" htmlFor="name">Name</label>
                                                    <input type="text" className="form-control form-control-sm w-100 w-100" id="name" />
                                                </div>
                                                <div className="col-xl-2 col-sm-6 mb-1">
                                                    <label className="mb-0" htmlFor="inp-ext">Language</label>
                                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                                        <option>Select Language</option>
                                                        <option>English</option>
                                                        <option>Spanish</option>
                                                        <option>Russian</option>
                                                        <option>Chinese</option>
                                                        <option>Creole</option>
                                                    </select>
                                                </div>
                                                <div className="col-xl-2 col-sm-6 mb-1">
                                                    <label className="form-label mb-0">Date</label>
                                                    <input className="form-control form-control-sm w-100 w-100" type="date" defaultValue="01/01/2024" />
                                                </div>
                                                <div className="col-xl-2 col-sm-6 mb-1">
                                                    <label className="mb-0" htmlFor="inp-ext">Status</label>
                                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                                        <option>Select Status</option>
                                                        <option>Send</option>
                                                        <option>Failed</option>
                                                    </select>
                                                </div>
                                                <div className="col-xl-auto col-sm-6">
                                                    <div className="pt-3">
                                                        <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13">Filter</button>
                                                        <button type="submit" className="btn btn-sm fs-13 btn-danger btn-danger-new">Reset</button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row gy-0 mb-2 mt-2">
                            <div className="col-xxl-12 col-md-12">
                                <div className="text-end">
                                    <Link to="caregiver-availability-work-pool-add-blasts." className="btn btn-success btn-success-new text-white ft-13 btn-padding">
                                        <i className="ri-add-line" /> Add Blast</Link>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-xl-12">
                                <div className="card mb-2 h-inherit">
                                    <div className="card-body p-2">
                                        <div className="table-responsive">
                                            <table className="table table-tickets table-bordered table-responsive-sm table-sm mb-0 main-table">
                                                <thead>
                                                    <tr className="bg-green">
                                                        <th rowSpan={2}>Name</th>
                                                        <th rowSpan={2}>Message</th>
                                                        <th rowSpan={2}>Language</th>
                                                        <th rowSpan={2}>Date</th>
                                                        <th colSpan={2} className="text-center">Status</th>
                                                        <th rowSpan={2} className="w-120 text-center width-action-block">Action</th>
                                                    </tr>
                                                    <tr className="bg-green">
                                                        <th className="text-center">Sent</th>
                                                        <th className="text-center">Failed</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {currentRecords.map((item, index) => (
                                                        <tr key={index}>
                                                            <td>{item.name}</td>
                                                            <td>{item.message}</td>
                                                            <td>{item.language}</td>
                                                            <td>{item.date}</td>
                                                            <td className="text-end pe-2">{item.sent}</td>
                                                            <td className="text-end pe-2">{item.failed}</td>
                                                            <td className="sm-btn text-end">
                                                                <Link  data-tooltip="View" className="btn btn-warning btn-warning-new btn-sm me-1" to="#">
                                                                    <i className="ri-eye-line label-icon align-middle" />
                                                                </Link>
                                                                <Link className="btn btn-primary me-1 btn-primary-new btn-sm" to="#"  data-tooltip="Edit">
                                                                    <i className="ri-pencil-line label-icon align-middle" />
                                                                </Link>
                                                                <button type="button" className="btn btn-danger btn-danger-new btn-sm">
                                                                    <Link  data-tooltip="Delete">
                                                                        <i className="ri-delete-bin-line label-icon align-middle" />
                                                                    </Link>
                                                                </button>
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
                        <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-4">
                            <div className="col-sm">
                                <div className="text-muted">
                                    Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">25</span>
                                    Results
                                </div>
                            </div>
                            <Pagination data={messages} recordsPerPage={5} setCurrentRecords={setCurrentRecords} />
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
