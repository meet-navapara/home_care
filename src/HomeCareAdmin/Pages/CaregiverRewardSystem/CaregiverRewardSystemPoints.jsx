
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import CaregiverRewardSystemTopnav from './CaregiverRewardSystemTopnav'
import Pagination from '../../Components/Pagination/Pagination'
import UseTitle from '../../../Utility/UseTitle/UseTitle';

export default function CaregiverRewardSystemPoints() {


    const [currentRecords, setCurrentRecords] = useState([]);

    const caregivers = [
        { id: 12453, name: "John Smith", phone: "929 555 1234", email: "smith@gmail.com", points: 1840 },
        { id: 58236, name: "James Smith", phone: "729 555 1234", email: "james@gmail.com", points: 1440 },
        { id: 78963, name: "Michael Williams", phone: "629 859 1234", email: "Williams@gmail.com", points: 1600 },
        { id: 45612, name: "James Smith", phone: "929 639 4564", email: "james@gmail.com", points: 1800 },
        { id: 45632, name: "Joseph Martinez", phone: "829 111 1234", email: "Martinez@gmail.com", points: 1630 },
        { id: 12563, name: "Daniel Walker", phone: "729 858 4564", email: "Walker@gmail.com", points: 1900 }
    ];


    return (
        <>
<UseTitle formattedTitle="Points | Caregiver Rewards System" />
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
                                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                                                        </div>
                                                        <div className="col-xl-2 col-sm-6 mb-1">
                                                            <label className="mb-0" htmlFor="category">Caregiver Name</label>
                                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Caregiver Name" />
                                                        </div>
                                                        <div className="col-xl-2 col-sm-6 mb-1">
                                                            <label className="mb-0" htmlFor="category">Caregiver Phone</label>
                                                            <input type="text" className="px-2 form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Caregiver Phone" />
                                                        </div>
                                                        <div className="col-xl-2 col-sm-6 mb-1 ">
                                                            <label className="mb-0" htmlFor="category">	Caregiver Email</label>
                                                            <input type="text" className="px-2 form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" placeholder="Caregiver Email" />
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
                        {/*add point*/}
                        <div className="text-end">
                            <button data-bs-toggle="modal" data-bs-target="#addPoints" className="btn btn-primary btn-primary-new shadow merge_ticket btn-padding"><i className="ri-file-add-line" /> Add Points</button>
                        </div>
                        <div className="row mt-2">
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
                                                                    <th>Caregiver Phone</th>
                                                                    <th>Caregiver Email</th>
                                                                    <th width="9%" className="text-center">Total Points</th>
                                                                    <th width="8%" className="text-center">Action</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {currentRecords.map((caregiver, index) => (
                                                                    <tr key={index}>
                                                                        <td>{caregiver.id}</td>
                                                                        <td>{caregiver.name}</td>
                                                                        <td>{caregiver.phone}</td>
                                                                        <td>{caregiver.email}</td>
                                                                        <td className="text-end pe-2">{caregiver.points}</td>
                                                                        <td className="text-end pe-2">
                                                                            <button data-bs-toggle="modal" data-bs-target="#updatePoints" type="button" className="btn btn-info btn-info-new btn-sm me-1">
                                                                                <Link  data-tooltip="Update" to="#">
                                                                                    <i className="ri-refresh-line label-icon align-middle text-white" />
                                                                                </Link>
                                                                            </button>
                                                                            <button type="button" className="btn btn-danger btn-danger-new btn-sm"  data-tooltip="Delete">
                                                                                <Link to="#">
                                                                                    <i className="ri-eye-line text-white label-icon align-middle" />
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
                                            <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-4">
                                                <div className="col-sm">
                                                    <div className="text-muted">
                                                        Showing <span className="fw-semibold">5</span> of <span className="fw-semibold">25</span>
                                                        Results
                                                    </div>
                                                </div>
                                                <Pagination data={caregivers} recordsPerPage={5} setCurrentRecords={setCurrentRecords} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>





            {/* model start   */}


            <div className="modal fade zoomIn" id="updatePoints" tabIndex={-1} aria-labelledby="createFolderModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-md">
                    <div className="modal-content border-0">
                        <div className="modal-header p-3 bg-success-subtle brn-bg">
                            <h5 className="modal-title" id="createFolderModalLabel">Update Points</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" id="addFolderBtn-close" aria-label="Close" />
                        </div>
                        <div className="modal-body pb-2">
                            <form autoComplete="off" className="needs-validation createfolder-form" id="createfolder-form" noValidate>
                                <div className="row">
                                    <div className="col-lg-6 mb-3">
                                        <div>
                                            <label htmlFor="foldername-input" className="form-label mb-0">Caregiver Name</label>
                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="foldername-input" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 mb-3">
                                        <div>
                                            <label htmlFor="foldername-input" className="form-label mb-0">Caregiver Phone</label>
                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="foldername-input" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 mb-3">
                                        <div>
                                            <label htmlFor="foldername-input" className="form-label mb-0">Caregiver Email</label>
                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="foldername-input" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 mb-3">
                                        <label htmlFor="foldername-input" className="form-label mb-0">Points</label>
                                        <div className="number caregiverAddEpoints">
                                            <span className="minus me-1">-</span>
                                            <input type="text" className='me-1' defaultValue={1} />
                                            <span className="plus">+</span>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer bg-light py-2">
                            <button type="button" className="btn btn-danger me-1 btn-danger-new btn-padding" data-bs-dismiss="modal"><i className="ri-close-line align-bottom" />Close</button>
                            <button type="submit" className="btn btn-primary btn-primary-new btn-padding" id="addNewFolder"><i className="ri-refresh-line" /> Update</button>
                        </div>
                    </div>
                </div>
            </div>


            {/* model end   */}

            {/* model start    */}


            <div className="modal fade zoomIn" id="addPoints" tabIndex={-1} aria-labelledby="createFolderModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-md">
                    <div className="modal-content border-0">
                        <div className="modal-header p-3 bg-success-subtle brn-bg">
                            <h5 className="modal-title" id="createFolderModalLabel">Add Points</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" id="addFolderBtn-close" aria-label="Close" />
                        </div>
                        <div className="modal-body pb-2">
                            <form autoComplete="off" className="needs-validation createfolder-form" id="createfolder-form" noValidate>
                                <div className="row">
                                    <div className="col-lg-6 mb-3">
                                        <div>
                                            <label htmlFor="foldername-input" className="form-label mb-0">Caregiver Name</label>
                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="foldername-input" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 mb-3">
                                        <div>
                                            <label htmlFor="foldername-input" className="form-label mb-0">Caregiver Phone</label>
                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="foldername-input" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 mb-3">
                                        <div>
                                            <label htmlFor="foldername-input" className="form-label mb-0">Caregiver Email</label>
                                            <input type="text" className="form-control form-control-sm w-100 w-100" id="foldername-input" required />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 mb-3">
                                        <label htmlFor="foldername-input" className="form-label mb-0">Points</label>
                                        <div className="number caregiverAddEpoints">
                                            <span className="minus me-1">-</span>
                                            <input type="text" className='me-1' defaultValue={1} />
                                            <span className="plus">+</span>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer bg-light py-2">
                            <button type="button" className="btn btn-danger btn-danger-new me-1 btn-padding" data-bs-dismiss="modal"><i className="ri-close-line align-bottom" />Close</button>
                            <button type="submit" className="btn btn-primary btn-primary-new btn-padding" id="addNewFolder"><i className="ri-file-add-line" /> Add</button>
                        </div>
                    </div>
                </div>
            </div>


            {/* model end  */}


        </>
    )
}
