import React from "react";
import InserviceTopNav from "../../InserviceTopNav";
import BundleStatusFilter from "./BundleStatusFilter";
import { Link } from "react-router-dom";
import Pagination from "../../../../../Utility/Pagination/Pagination";


const BundleStatus = () => {
  return (
   
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-3">
            <BundleStatusFilter/>
            <div className="row">
                <div className="col-xl-12">
                  <div className="card mb-2 h-inherit">
                    <div className="card-body mt-1 p-2">
                      <div className="table-responsive">
                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                          <thead className="table-light">
                            <tr className="bg-green">
                              <th>Caregiver Code</th>
                              <th>First Name</th>
                              <th>Last Name</th>
                              <th>Bundle Title</th>
                              <th>Bundle Start Date</th>
                              <th>Bundle Complete Date</th>
                              <th>Hours Awarded</th>
                              <th>Status</th>
                              <th></th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>12563</td>
                              <td>John</td>
                              <td>William</td>
                              <td>2024 Inservice Bundle</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>3 Hrs 0 Mins</td>
                              <td>
                                   <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">In-Propress</span>
                              </td>
                              <td>
                                  <Link className="btn btn-info btn-info-new btn-sm me-1"
                                      to="">
                                      <i className="ri-printer-line" data-tooltip="Certificate"></i>
                                  </Link>
                                  <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                      <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
                                  </Link>
                              </td>
                              </tr>
                                        <tr>
                              <td>12563</td>
                              <td>John</td>
                              <td>William</td>
                              <td>2024 Inservice Bundle</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>3 Hrs 0 Mins</td>
                              <td>
                                <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Completed</span>
                              </td>
                              <td>
                                  <Link className="btn btn-info btn-info-new btn-sm me-1"
                                      to="">
                                      <i className="ri-printer-line" data-tooltip="Certificate"></i>
                                  </Link>
                                  <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                      <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
                                  </Link>
                              </td>
                              </tr>
                                  <tr>
                              <td>12563</td>
                              <td>John</td>
                              <td>William</td>
                              <td>2024 Inservice Bundle</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>3 Hrs 0 Mins</td>
                              <td>
                                   <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">In-Propress</span>
                              </td>
                              <td>
                                  <Link className="btn btn-info btn-info-new btn-sm me-1"
                                      to="">
                                      <i className="ri-printer-line" data-tooltip="Certificate"></i>
                                  </Link>
                                  <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                      <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
                                  </Link>
                              </td>
                              </tr>
                                        <tr>
                              <td>12563</td>
                              <td>John</td>
                              <td>William</td>
                              <td>2024 Inservice Bundle</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>3 Hrs 0 Mins</td>
                              <td>
                                <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Completed</span>
                              </td>
                              <td>
                                  <Link className="btn btn-info btn-info-new btn-sm me-1"
                                      to="">
                                      <i className="ri-printer-line" data-tooltip="Certificate"></i>
                                  </Link>
                                  <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                      <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
                                  </Link>
                              </td>
                              </tr>
                                  <tr>
                              <td>12563</td>
                              <td>John</td>
                              <td>William</td>
                              <td>2024 Inservice Bundle</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>3 Hrs 0 Mins</td>
                              <td>
                                   <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">In-Propress</span>
                              </td>
                              <td>
                                  <Link className="btn btn-info btn-info-new btn-sm me-1"
                                      to="">
                                      <i className="ri-printer-line" data-tooltip="Certificate"></i>
                                  </Link>
                                  <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                      <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
                                  </Link>
                              </td>
                              </tr>
                                        <tr>
                              <td>12563</td>
                              <td>John</td>
                              <td>William</td>
                              <td>2024 Inservice Bundle</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>10/15/2025<br/>09:34:33 PM</td>
                              <td>3 Hrs 0 Mins</td>
                                 <td>
                                <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">Completed</span>
                              </td>
                              <td>
                                  <Link className="btn btn-info btn-info-new btn-sm me-1"
                                      to="">
                                      <i className="ri-printer-line" data-tooltip="Certificate"></i>
                                  </Link>
                                  <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                                      <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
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
};

export default BundleStatus;
