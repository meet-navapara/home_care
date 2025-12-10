
import React, { useState } from 'react'
import CaregiverRewardSystemTopnav from './CaregiverRewardSystemTopnav'
import Pagination from '../../Components/Pagination/Pagination'
import UseTitle from '../../../Utility/UseTitle/UseTitle';

export default function CaregiverRewardSystemPatients() {

    const [currentRecords , setCurrentRecords] = useState([]);
    

    const referrals = [
        { name: "Betty Allen", contact: "929 555 1234", date: "11/14/2024", relationship: "Sister", comments: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem totam itaque repellat quia impedit maxime." },
        { name: "James Smith", contact: "729 555 1234", date: "11/15/2024", relationship: "Brother", comments: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem totam itaque repellat quia impedit maxime." },
        { name: "James Smith", contact: "729 555 1234", date: "11/15/2024", relationship: "Brother", comments: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem totam itaque repellat quia impedit maxime." },
        { name: "James Smith", contact: "729 555 1234", date: "11/15/2024", relationship: "Brother", comments: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem totam itaque repellat quia impedit maxime." },
        { name: "James Smith", contact: "729 555 1234", date: "11/15/2024", relationship: "Brother", comments: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem totam itaque repellat quia impedit maxime." },
        { name: "James Smith", contact: "729 555 1234", date: "11/15/2024", relationship: "Brother", comments: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem totam itaque repellat quia impedit maxime." },
    
    ];

    return (
        <>
        <UseTitle formattedTitle="Referrals Patients | Caregiver Rewards System" />

            <div className="main-content">
                <div className="page-content pb-[35px]">
                    <div className="container-fluid">
                        <div className="row mt-3">
                            <div className="col-6">
                                <h4>Referrals By Patient</h4>
                            </div>
                            <div className="col-6 text-end">
                                <button className="btn btn-sm btn-padding btn-success ft-13"><i className="ri-upload-line me-2" />Export</button>
                            </div>
                        </div>
                        <div className="row mt-3">
                            <div className="col-12">
                                <div className="card mb-3">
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
                                                            <label className="mb-0" htmlFor="category">Name of Person</label>
                                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Name of Person" />
                                                        </div>
                                                        <div className="col-xl-2 col-sm-6 mb-1">
                                                            <label className="mb-0" htmlFor="category">Contact Number</label>
                                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Contact Number" />
                                                        </div>
                                                        <div className="col-xl-2 col-sm-6 mb-1">
                                                            <label className="mb-0" htmlFor="category">Referral date</label>
                                                            <input className="form-control form-control-sm w-100 w-100 input-daterange-datepicker" type="text" name="birthday" defaultValue />
                                                        </div>
                                                        <div className="col-xl-2 col-sm-6 mb-1">
                                                            <label className="mb-0" htmlFor="category">Relationship Preson</label>
                                                            <input type="text" className="px-2 form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Relationship Preson" />
                                                        </div>
                                                        <div className="col-xl-auto col-sm-6">
                                                            <div className="mt-3">
                                                                <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13 me-1">Filter</button>
                                                                <button type="submit" className="btn btn-sm fs-13 btn-danger btn-danger-new ">Reset</button>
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
                        <div className="row mt-3 mb-5">
                            <div className="col">
                                <div className="h-100">
                                    <div className="row">
                                        <div className="col-xl-12">
                                            <div className="card mb-2 h-inherit">
                                                <div className="card-body p-2">
                                                    <div className="table-responsive">
                                                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                                                            <thead className="table-light">
                                                                <tr>
                                                                    <th width="15%">Name of Person</th>
                                                                    <th width="10%">Contact Number</th>
                                                                    <th width="10%">Referral Date</th>
                                                                    <th width="14%">Your Relationship</th>
                                                                    <th>Comments</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {currentRecords.length > 0 ? (
                                                                    currentRecords.map((referral, index) => (
                                                                        <tr key={index}>
                                                                            <td>{referral.name}</td>
                                                                            <td>{referral.contact}</td>
                                                                            <td>{referral.date}</td>
                                                                            <td>{referral.relationship}</td>
                                                                            <td>{referral.comments}</td>
                                                                        </tr>
                                                                    ))
                                                                ) : (
                                                                    <tr>
                                                                        <td colSpan="5" className="text-center">
                                                                            No referrals found.
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start">
                                                <div className="col-sm">
                                                    <div className="text-muted">
                                                        Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">25</span>
                                                        Results
                                                    </div>
                                                </div>
                                                <Pagination data = {referrals} recordsPerPage={5} setCurrentRecords={setCurrentRecords} />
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
