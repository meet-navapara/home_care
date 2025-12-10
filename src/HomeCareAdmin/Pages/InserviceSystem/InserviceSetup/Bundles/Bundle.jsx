import React from 'react'
import InserviceTopNav from '../../InserviceTopNav'
import BundleFilter from './BundleFilter';
import { Link } from 'react-router-dom';
import VideoModel from './VideoModel';
import Pagination from '../../../../../Utility/Pagination/Pagination';

const Bundle = () => {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-3">
            <BundleFilter />
            <div className="mb-2 d-block justify-content-between align-items-center mb-1">
              <div className=" mt-sm-0 mt-3 align-items-center text-right">
                <Link className="btn-xs btn btn-success btn-success-new btn-padding" 
                to="/admin/inservice-system/add-bundle">
                  Add New Bundle
                </Link>
              </div>
            </div>
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-1 p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>S No</th>
                            <th>Bundle Title</th>
                            <th>Discipline</th>
                            <th>Bundle Description</th>
                            <th>Start Date</th>
                            <th>End date</th>
                            <th>Hours Awarded</th>
                            <th>Status</th>
                            <th className='w-130'>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>(1)</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>PCA,HHA</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>10/13/2023</td>
                            <td>12/31/2024</td>
                            <td>3 hrs 0 mins</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/edit-bundle">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#videomodel">
                                <i className="ri-video-on-fill" data-tooltip="Vidoe"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>(2)</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>PCA,HHA</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>10/13/2023</td>
                            <td>12/31/2024</td>
                            <td>3 hrs 0 mins</td>
                            <td className="text-center p-0">
                              <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">In-Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/edit-bundle">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#videomodel">
                                <i className="ri-video-on-fill" data-tooltip="Vidoe"></i>
                              </Link>
                              <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>(3)</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>PCA,HHA</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>10/13/2023</td>
                            <td>12/31/2024</td>
                            <td>3 hrs 0 mins</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/edit-bundle">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#videomodel">
                                <i className="ri-video-on-fill" data-tooltip="Vidoe"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>(4)</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>PCA,HHA</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>10/13/2023</td>
                            <td>12/31/2024</td>
                            <td>3 hrs 0 mins</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/edit-bundle">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#videomodel">
                                <i className="ri-video-on-fill" data-tooltip="Vidoe"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>(5)</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>PCA,HHA</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>10/13/2023</td>
                            <td>12/31/2024</td>
                            <td>3 hrs 0 mins</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Active</span>
                            </td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/edit-bundle">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1"
                                 data-bs-toggle="modal" data-bs-target="#videomodel">
                                <i className="ri-video-on-fill" data-tooltip="Vidoe"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>(6)</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>PCA,HHA</td>
                            <td>Q1 - 2024 Inservice Bundle</td>
                            <td>10/13/2023</td>
                            <td>12/31/2024</td>
                            <td>3 hrs 0 mins</td>
                            <td className="text-center p-0">
                              <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">In-Active</span>
                            </td>
                            <td className="text-end py-1">
                            <Link className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/edit-bundle">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-primary btn-primary-new btn-sm me-1"
                                 data-bs-toggle="modal" data-bs-target="#videomodel">
                                <i className="ri-video-on-fill" data-tooltip="Vidoe"></i>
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
                <Pagination  />
              </div>
            </div>
          </div>
        </div>
      </div>

      <VideoModel/>
    </>
  );
}

export default Bundle
