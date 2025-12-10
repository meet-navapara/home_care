
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import AiWorkFlowAgentHeader from './AiWorkFlowAgentHeader'
import Pagination from '../../Components/Pagination/Pagination';

export default function AiWorkFlowAgentCalls() {

      const [currentRecords , setCurrentRecords] = useState([]);

    const agents = [
        { name: "Sarah", description: "Visit Verifier, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Tina", description: "Your Auto Scheduler, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Leah", description: "Inservice Manager, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Randa", description: "Time Sheet Collector, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Cari", description: "Compliance Manager, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Robert", description: "Overtime Cop, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Esther", description: "Fraud Monitor, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Rina", description: "Survey Collector, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "David", description: "Call Monitor, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Ruby", description: "Incident Monitoring, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
        { name: "Lina", description: "Customer Service Manager, Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse repudiandae vel totam." },
      ];

    return (
        <>

            <div className="main-content">
                <div className="page-content pb-[35px]" >
                    <div className="container-fluid mt-2">
                        <div className="row mt-4">
                            <div className="col-xl-12">
                                <div className="card mb-0">
                                    <div className="card-body p-2">
                                        <div className="table-responsive">
                                            <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th className="text-start" width="20%">Agent Name</th>
                                                        <th className="text-start">Description</th>
                                                        <th className="w-110 text-center">Commands</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {currentRecords.map((agent, index) => (
                                                        <tr key={index}>
                                                            <td className="text-start">{agent.name}</td>
                                                            <td className="text-start">{agent.description}</td>
                                                            <td className="sm-btn action-buttons text-center">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary btn-primary-new btn-sm"
                                                                    data-bs-toggle="modal"
                                                                    data-bs-target="#editForm"
                                                                >
                                                                    <Link  data-tooltip="Edit">
                                                                        <i className="ri-pencil-line label-icon align-middle" />
                                                                    </Link>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="align-items-center mt-2 row text-center text-sm-start"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mb-5 align-items-center pt-2 justify-content-between row text-center text-sm-start">
                            <div className="col-sm">
                                <div className="text-muted">
                                    Showing <span className="fw-semibold">11</span> of <span className="fw-semibold">25</span>
                                    Results
                                </div>
                            </div>
                              <Pagination data = {agents} recordsPerPage={5} setCurrentRecords={setCurrentRecords} />
                        </div> 
                    </div>
                </div>
            </div>

        </>
    )
}
