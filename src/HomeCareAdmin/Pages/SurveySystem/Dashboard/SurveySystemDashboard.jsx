import React from 'react'
import TopNavBar from '../TopNavBar'
import { CaregiverRatingsChart, CaregiverSurveyChart, PatientRatingsChart, PatientSurveyChart } from '../../../../Chart/SurveySystemChart'
import UseTitle from '../../../../Utility/UseTitle/UseTitle'


const SurveySystemDashboard = () => {
    return (
        <>
        <UseTitle formattedTitle="Dashboard | Survey System" />
            <div className="main-content">
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="card-body p-0 mt-3">
                            <div className="row row-cols-5 g-2">
                                <div className="col">
                                    <div className="card card-animate bg-info-new card-height-100">
                                        <div className="card-body d-flex flex-column">
                                            <div className="d-flex align-items-center">
                                                <div className="flex-grow-1 overflow-hidden">
                                                    <h4 className="fw-medium text-white text-truncate mb-0">
                                                        Total Patients
                                                    </h4>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-end justify-content-between mt-auto ">
                                                <div>
                                                    <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                                                        <span data-target>709</span>
                                                    </h4>
                                                </div>
                                                <div className="avatar-sm flex-shrink-0">
                                                    <span className="avatar-title bg-white  rounded fs-3">
                                                        <i className="ri-nurse-line bx-add-to-queue text-dark" />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="card card-animate bg-success-new card-height-100">
                                        <div className="card-body d-flex flex-column">
                                            <div className="d-flex align-items-center">
                                                <div className="flex-grow-1 overflow-hidden">
                                                    <h4 className="fw-medium text-white text-truncate mb-0">
                                                        Total Caregivers
                                                    </h4>
                                                </div>
                                            </div>
                                            <div className="d-flex align-items-end justify-content-between mt-auto ">
                                                <div>
                                                    <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                                                        <span data-target>245</span>
                                                    </h4>
                                                </div>
                                                <div className="avatar-sm flex-shrink-0">
                                                    <span className="avatar-title bg-white  rounded fs-3">
                                                        <i className="bx bxs-user text-dark" />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="card card-animate bg-info-new card-height-100 bg-[#3ab0be]">
                                        <div className="card-body">
                                            <div className="d-flex align-items-center">
                                                <div className="flex-grow-1 overflow-hidden">
                                                    <h4 className=" fw-medium text-white mb-0">
                                                        Average Rating
                                                    </h4>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-2 mt-3">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Caregivers
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">4</p>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-2">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Patients
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">5</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="card card-animate card-height-100 bg-warning-new">
                                        <div className="card-body">
                                            <div className="d-flex align-items-center">
                                                <div className="flex-grow-1 overflow-hidden">
                                                    <h4 className=" fw-medium text-white mb-0">
                                                        Caregivers Survey Completed
                                                    </h4>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-2 mt-3">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Total
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">1300</p>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-2">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Last 7 Days
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">200</p>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-2">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Last 30 Days
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">440</p>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Last 90 Days</p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">640</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col">
                                    <div className="card card-animate card-height-100 bg-primary-new">
                                        <div className="card-body">
                                            <div className="d-flex align-items-center">
                                                <div className="flex-grow-1 overflow-hidden">
                                                    <h4 className=" fw-medium text-white mb-0">
                                                        Patients Survey Completed
                                                    </h4>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-2 mt-3">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Total
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">1200</p>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-2">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Last 7 Days
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">200</p>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-2">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Last 30 Days
                                                    </p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">440</p>
                                                </div>
                                            </div>
                                            <div className="d-flex">
                                                <div className="flex-grow-1">
                                                    <p className="text-truncate text-white fs-14 mb-0">Last 90 Days</p>
                                                </div>
                                                <div className="flex-shrink-0">
                                                    <p className="mb-0 text-white">560</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <PatientSurveyChart/>
                            <CaregiverSurveyChart/>
                             <PatientRatingsChart/>
                             <CaregiverRatingsChart/>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default SurveySystemDashboard