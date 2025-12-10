import React from "react";
import InserviceTopNav from "../../InserviceTopNav";
import VideoCompleteFilter from "./VideoCompleteFilter";
import { Link } from "react-router-dom";
import Pagination from "../../../../../Utility/Pagination/Pagination";

const VideoComplete = () => {
  return (
    <div className="main-content">
      <div className="page-content">
        <InserviceTopNav />
        <div className="container-fluid mt-3">
          <VideoCompleteFilter />
          <div className="row">
            <div className="col-xl-12">
              <div className="card mb-2 h-inherit">
                <div className="card-body mt-1 p-2">
                  <div className="table-responsive">
                    <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                      <thead className="table-light">
                        <tr className="bg-green">
                          <th width="10%">Caregiver Code</th>
                          <th>First Name</th>
                          <th>Last Name</th>
                          <th>Video Title</th>
                          <th width="10%">Video Complete Date</th>
                          <th>Status</th>
                          <th className="w-90">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>12563</td>
                          <td>John</td>
                          <td>William</td>
                          <td>Human Connection to Patient Care Empathy</td>
                          <td>10/15/2025</td>
                          <td>
                            <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">
                              In-Propress
                            </span>
                          </td>
                          <td>
                            <Link
                              className="btn btn-info btn-info-new btn-sm me-1"
                              to=""
                            >
                              <i className="ri-printer-line" data-tooltip="Print"></i>
                            </Link>
                            <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                              <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>12565</td>
                          <td>John</td>
                          <td>William</td>
                          <td>Human Connection to Patient Care Empathy</td>
                          <td>10/15/2025</td>
                          <td>
                            <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">
                              Completed
                            </span>
                          </td>
                          <td>
                            <Link
                              className="btn btn-info btn-info-new btn-sm me-1"
                              to=""
                            >
                              <i className="ri-printer-line" data-tooltip="Print"></i>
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
                          <td>Human Connection to Patient Care Empathy</td>
                          <td>10/15/2025</td>
                          <td>
                            <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">
                              In-Propress
                            </span>
                          </td>
                          <td>
                            <Link
                              className="btn btn-info btn-info-new btn-sm me-1"
                              to=""
                            >
                              <i className="ri-printer-line" data-tooltip="Print"></i>
                            </Link>
                            <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                              <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>12565</td>
                          <td>John</td>
                          <td>William</td>
                          <td>Human Connection to Patient Care Empathy</td>
                          <td>10/15/2025</td>
                          <td>
                            <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">
                              Completed
                            </span>
                          </td>
                          <td>
                            <Link
                              className="btn btn-info btn-info-new btn-sm me-1"
                              to=""
                            >
                              <i className="ri-printer-line" data-tooltip="Print"></i>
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
                          <td>Human Connection to Patient Care Empathy</td>
                          <td>10/15/2025</td>
                          <td>
                            <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">
                              In-Propress
                            </span>
                          </td>
                          <td>
                            <Link
                              className="btn btn-info btn-info-new btn-sm me-1"
                              to=""
                            >
                              <i className="ri-printer-line" data-tooltip="Print"></i>
                            </Link>
                            <Link className="btn btn-primary btn-primary-new btn-sm me-1">
                              <i className="ri-file-excel-2-line" data-tooltip="Excel"></i>
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>12565</td>
                          <td>John</td>
                          <td>William</td>
                          <td>Human Connection to Patient Care Empathy</td>
                          <td>10/15/2025</td>
                          <td>
                            <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">
                              Completed
                            </span>
                          </td>
                          <td>
                            <Link
                              className="btn btn-info btn-info-new btn-sm me-1"
                              to=""
                            >
                              <i className="ri-printer-line" data-tooltip="Print"></i>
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

export default VideoComplete;
