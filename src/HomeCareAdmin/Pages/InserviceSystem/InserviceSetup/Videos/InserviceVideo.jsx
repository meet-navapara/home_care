import React from 'react'
import InserviceTopNav from '../../InserviceTopNav';
import VideoFilter from './VideoFilter';
import { Link } from 'react-router-dom';
import Pagination from '../../../../../Utility/Pagination/Pagination';

const InserviceVideo = () => {
  return (
  
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-3">
            <VideoFilter/>  
            <div className="mt-2 align-items-center text-right">
                <Link className="btn-xs btn btn-success btn-success-new btn-padding" 
                to="/admin/inservice-system/inservice-setup/add-video">Add New Video / Topic</Link>
            </div>
            <div className="row mt-2">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-1 p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>S No</th>
                            <th width="15%">Topic Title</th>
                            <th>Thumbnail</th>
                            <th>Topic Description</th>
                            <th>Actual Time	</th>
                            <th>Acc. Time</th>
                            <th>Status</th>
                            <th className='w-160'>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>(1)</td>
                            <td>Human Connection to Patient Care Empathy</td>
                             <td className='p-1'><img className='w-[100px]' src='/src/assets/images/agency7.png'/></td>
                           <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus aliquid id doloribus, tenetur quod nisi. Quae optio inventore modi deserunt impedit! Culpa recusandae.</td>
                            <td>4 Mins</td>
                            <td>4 Mins</td>
                            <td>
                             <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">In-Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/inservice-setup/edit-video">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                <i className="ri-file-copy-line" data-tooltip="Clone"></i>
                              </Link>
                               <Link className="btn btn-secondary btn-secondary-new btn-sm me-1">
                                <i className="ri-question-answer-line " data-tooltip="Q&A"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>  
                          <tr>
                            <td>(2)</td>
                            <td>Human Connection to Patient Care Empathy</td>
                             <td className='p-1'><img className='w-[100px]' src='/src/assets/images/agency7.png'/></td>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus aliquid id doloribus, tenetur quod nisi. Quae optio inventore modi deserunt impedit! Culpa recusandae.</td>
                            <td>4 Mins</td>
                            <td>4 Mins</td>
                            <td>
                              <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">In-Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/inservice-setup/edit-video">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                <i className="ri-file-copy-line" data-tooltip="Clone"></i>
                              </Link>
                               <Link className="btn btn-secondary btn-secondary-new btn-sm me-1">
                                <i className="ri-question-answer-line " data-tooltip="Q&A"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                            <tr>
                            <td>(3)</td>
                            <td>Human Connection to Patient Care Empathy</td>
                             <td className='p-1'><img className='w-[100px]' src='/src/assets/images/agency7.png'/></td>
                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus aliquid id doloribus, tenetur quod nisi. Quae optio inventore modi deserunt impedit! Culpa recusandae.</td>                            <td>4 Mins</td>
                            <td>4 Mins</td>
                            <td>
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/inservice-setup/edit-video">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                <i className="ri-file-copy-line" data-tooltip="Clone"></i>
                              </Link>
                               <Link className="btn btn-secondary btn-secondary-new btn-sm me-1">
                                <i className="ri-question-answer-line " data-tooltip="Q&A"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                            <tr>
                            <td>(4)</td>
                            <td>Human Connection to Patient Care Empathy</td>
                             <td className='p-1'><img className='w-[100px]' src='/src/assets/images/agency7.png'/></td>
                         <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus aliquid id doloribus, tenetur quod nisi. Quae optio inventore modi deserunt impedit! Culpa recusandae.</td>                            <td>4 Mins</td>
                            <td>4 Mins</td>
                            <td>
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/inservice-setup/edit-video">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                <i className="ri-file-copy-line" data-tooltip="Clone"></i>
                              </Link>
                               <Link className="btn btn-secondary btn-secondary-new btn-sm me-1">
                                <i className="ri-question-answer-line " data-tooltip="Q&A"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                            <tr>
                            <td>(5)</td>
                            <td>Human Connection to Patient Care Empathy</td>
                             <td className='p-1'><img className='w-[100px]' src='/src/assets/images/agency7.png'/></td>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus aliquid id doloribus, tenetur quod nisi. Quae optio inventore modi deserunt impedit! Culpa recusandae.</td>
                            <td>4 Mins</td>
                            <td>4 Mins</td>
                            <td>
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/inservice-setup/edit-video">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                <i className="ri-file-copy-line" data-tooltip="Clone"></i>
                              </Link>
                               <Link className="btn btn-secondary btn-secondary-new btn-sm me-1">
                                <i className="ri-question-answer-line " data-tooltip="Q&A"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          
                        
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <Pagination />
              </div>
            </div>  
          </div>
        </div>
      </div>
  
  );
}

export default InserviceVideo
