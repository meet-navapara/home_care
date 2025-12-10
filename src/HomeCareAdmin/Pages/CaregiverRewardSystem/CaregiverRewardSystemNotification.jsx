
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CaregiverRewardSystemTopnav from './CaregiverRewardSystemTopnav'
import Pagination from '../../Components/Pagination/Pagination';
import UseTitle from '../../../Utility/UseTitle/UseTitle';

export default function CaregiverRewardSystemNotification() {

    const [currentRecords, setCurrentRecords] = useState([]);

    const caregiverMessages = [
        {
            id: 12453,
            name: "John Smith",
            message: "Your dedication is truly remarkable, and I am grateful for everything you do."
        },
        {
            id: 58236,
            name: "James Smith",
            message: "You are an incredible caregiver, and I am so grateful to have you."
        },
        {
            id: 78963,
            name: "Michael Williams",
            message: "You make a difference in the lives of those you care for."
        },
        {
            id: 45612,
            name: "James Smith",
            message: "You are an incredible caregiver, and I am so grateful to have you."
        },
        {
            id: 45632,
            name: "Joseph Martinez",
            message: "Your dedication is truly remarkable, and I am grateful for everything you do."
        },
        {
            id: 12563,
            name: "Daniel Walker",
            message: "You make a difference in the lives of those you care for."
        }
    ];

    return (
        <>
<UseTitle formattedTitle="Notifications | Caregiver Rewards System" />
            <div className="main-content">
                <div className="page-content pb-[35px]">
                    <div className="container-fluid">
                        <div className="row mt-3">
                            <div className="col-12">
                                <div className="card mb-2">
                                    <div className="card-body accordion accordion-flush sm-pad p-0 filter-block-list" id="accordionFlushExample">
                                        <div className="accordion-item ">
                                            <div className="accordion-header" id="flush-heading1">
                                                <button className="accordion-button collapsed pading-filter-heading border p-2" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1"><h5 className="mb-0">Filter</h5>
                                                </button>
                                            </div>
                                            <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                                                <div className="accordion-body">
                                                    <div className="row gy-1">
                                                        <div className="col-xl-2 col-sm-6 mb-1">
                                                            <label className="mb-0" htmlFor="category">Caregiver ID</label>
                                                            <input type="text" className="px-2 form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Caregiver ID" />
                                                        </div>
                                                        <div className="col-xl-2 col-sm-6 mb-1">
                                                            <label className="mb-0" htmlFor="category">Caregiver Name</label>
                                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="First Name" />
                                                        </div>
                                                        <div className="col-xl-auto col-sm-6">
                                                            <div className="mt-3">
                                                                <button type="submit" className="btn btn-primary btn-primary-new btn-sm-new btn-padding me-1">Filter</button>
                                                                <button type="submit" className="btn btn-sm-new btn-danger btn-danger-new btn-padding">Reset</button>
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
                        {/*listing start*/}
                        <div className=" mt-sm-0 mt-2 align-items-center text-end">
                            <button className="btn btn-info btn-info-new btn-padding" data-bs-toggle="modal" data-bs-target="#addNotification"><i className="ri-add-line" /> Add Notifcation</button>
                        </div>
                        <div className="row mt-1">
                            <div className="col">
                                <div className="h-100">
                                    <div className="row">
                                        <div className="col-xl-12">
                                            <div className="card mb-2 h-inherit">
                                                <div className="card-body p-2">
                                                    <div className="table-responsive">
                                                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                                                            <thead className="table-light">
                                                                <tr className="bg-green">
                                                                    <th>Caregiver ID</th>
                                                                    <th>Caregiver Name</th>
                                                                    <th>Message</th>
                                                                    <th width="6%" className="text-center">Action</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {caregiverMessages.length > 0 ? (
                                                                    caregiverMessages.map((caregiver, index) => (
                                                                        <tr key={index}>
                                                                            <td>{caregiver.id}</td>
                                                                            <td>{caregiver.name}</td>
                                                                            <td>{caregiver.message}</td>
                                                                            <td className="text-end pe-2">
                                                                                <button
                                                                                    type="button"
                                                                                    className="btn btn-primary btn-primary-new btn-sm"
                                                                                    
                                                                                    data-tooltip="Log"
                                                                                >
                                                                                    <i className="ri-login-box-line label-icon align-middle" />
                                                                                </button>
                                                                            </td>
                                                                        </tr>
                                                                    ))
                                                                ) : (
                                                                    <tr>
                                                                        <td colSpan="4" className="text-center">
                                                                            No caregivers found.
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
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
                                                <Pagination data={caregiverMessages} recordsPerPage={5} setCurrentRecords={setCurrentRecords} />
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
    )
}
