import React from 'react'
import { Link } from 'react-router-dom'
import CompletedCourseModel from './CompletedCourseModel'

const CompletedCourses = () => {
  return (
    <>
        <div className="card">
        <div className="card-header bg-info-subtle p-2 px-3">
          <div className="col-12">
            <h2 className="fs-18 mb-0 fw-medium">Completed Courses</h2>
          </div>
        </div>
        <div className="card-body ticket-view-text p-3 pt-1">
            <div className="table-responsive">
                <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                <thead className="table-light">
                    <tr className="bg-green">
                    <th className='py-2'>Course Name</th>
                    <th className='py-2'>Watched <br/>Status</th>
                    <th className='py-2'>Test <br/>Status</th>
                    <th className='py-2'>Test <br/>Taken</th>
                    <th className='py-2'>Re-Test<br/>Attempts</th>
                    <th className='py-2'>Score</th>
                    <th className='py-2'>Video <br/>Duration</th>
                    <th className='py-2'>Accredited <br/>Time</th>
                    <th className='py-2'>Completion <br/>Date</th>
                    <th className='py-2'>Action</th>
                    </tr>
                   
                </thead>
                <tbody>
                    <tr>
                    <td>Human Connection to Patient Care Empathy</td>
                    <td>Completed</td>
                    <td>Pass</td>
                    <td><span className="badge text-bg-success p-2">1</span></td>
                    <td></td>
                    <td className="text-center p-0">
                        100%
                    </td>
                    <td>4 mins</td>
                     <td>4 mins</td>
                     <td>02/14/2024</td>
                    <td className='text-end py-1'>
                        <Link data-bs-toggle="modal" data-bs-target="#completedcourseview" 
                            className="btn btn-info btn-info-new btn-sm me-1"
                        to=""><i className="ri-eye-line" data-tooltip="View"></i> View
                        </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>Human Connection to Patient Care Empathy</td>
                    <td>Completed</td>
                    <td>Pass</td>
                    <td><span className="badge text-bg-success p-2">1</span></td>
                    <td></td>
                    <td className="text-center p-0">
                        100%
                    </td>
                    <td>4 mins</td>
                     <td>4 mins</td>
                     <td>02/14/2024</td>
                    <td className='text-end py-1'>
                        <Link data-bs-toggle="modal" data-bs-target="#completedcourseview" 
                        className="btn btn-info btn-info-new btn-sm me-1"
                        to=""><i className="ri-eye-line" data-tooltip="View"></i> View
                        </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>Human Connection to Patient Care Empathy</td>
                    <td>Completed</td>
                    <td>Pass</td>
                    <td><span className="badge text-bg-success p-2">1</span></td>
                    <td></td>
                    <td className="text-center p-0">
                        100%
                    </td>
                    <td>4 mins</td>
                     <td>4 mins</td>
                     <td>02/14/2024</td>
                    <td className='text-end py-1'>
                        <Link data-bs-toggle="modal" data-bs-target="#completedcourseview" 
                        className="btn btn-info btn-info-new btn-sm me-1"
                        to=""><i className="ri-eye-line" data-tooltip="View"></i> View
                        </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>Human Connection to Patient Care Empathy</td>
                    <td>Completed</td>
                    <td>Pass</td>
                    <td><span className="badge text-bg-success p-2">1</span></td>
                    <td></td>
                    <td className="text-center p-0">
                        100%
                    </td>
                    <td>4 mins</td>
                     <td>4 mins</td>
                     <td>02/14/2024</td>
                    <td className='text-end py-1'>
                        <Link data-bs-toggle="modal" data-bs-target="#completedcourseview" 
                        className="btn btn-info btn-info-new btn-sm me-1"
                        to=""><i className="ri-eye-line" data-tooltip="View"></i> View
                        </Link>
                    </td>
                    </tr>
               
                 
                   
                </tbody>
                </table>
            </div>
        </div>
      </div> 

      <CompletedCourseModel/>
    </>
  )
}

export default CompletedCourses
