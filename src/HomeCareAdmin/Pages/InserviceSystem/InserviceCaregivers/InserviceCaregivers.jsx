import React from "react";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { Link } from "react-router-dom";
import CaregiverFilter from "./CaregiverFilter";
import InserviceTopNav from "../InserviceTopNav";

const InserviceCaregivers = () => {
  return (
    <>
      <UseTitle formattedTitle={"Caregivers | Inservice System"} />
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-3  ">
            <CaregiverFilter />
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
                            <th>Zip</th>
                            <th>Country</th>
                            <th>Office ID</th>
                            <th>Hire Date</th>
                            <th>Status</th>
                            <th className="w-90">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>12563</td>
                            <td>John</td>
                            <td>William</td>
                            <td>1253</td>
                            <td>BRONX</td>
                            <td>58963</td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">
                                In-Active
                              </span>
                            </td>
                            <td className="text-end py-1">
                              <Link
                                className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/caregiver-view"
                              >
                                <i className="ri-eye-line" data-tooltip="View"></i> View
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>John</td>
                            <td>William</td>
                            <td>1253</td>
                            <td>BRONX</td>
                            <td>58963</td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">
                                Active
                              </span>
                            </td>
                            <td className="text-end py-1">
                              <Link
                                className="btn btn-info btn-info-new btn-sm me-1"
                                href=""
                              >
                                <i className="ri-eye-line" data-tooltip="View"></i> View
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>John</td>
                            <td>William</td>
                            <td>1253</td>
                            <td>BRONX</td>
                            <td>58963</td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">
                                Active
                              </span>
                            </td>
                            <td className="text-end py-1">
                              <Link
                                className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/caregiver-view"
                              >
                                <i className="ri-eye-line" data-tooltip="View"></i> View
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>John</td>
                            <td>William</td>
                            <td>1253</td>
                            <td>BRONX</td>
                            <td>58963</td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">
                                In-Active
                              </span>
                            </td>
                            <td className="text-end py-1">
                              <Link
                                className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/caregiver-view"
                              >
                                <i className="ri-eye-line" data-tooltip="View"></i> View
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>John</td>
                            <td>William</td>
                            <td>1253</td>
                            <td>BRONX</td>
                            <td>58963</td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">
                                Active
                              </span>
                            </td>
                            <td className="text-end py-1">
                              <Link
                                className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/caregiver-view"
                              >
                                <i className="ri-eye-line" data-tooltip="View"></i> View
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>John</td>
                            <td>William</td>
                            <td>1253</td>
                            <td>BRONX</td>
                            <td>58963</td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal  ">
                                Active
                              </span>
                            </td>
                            <td className="text-end py-1">
                              <Link
                                className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/caregiver-view"
                              >
                                <i className="ri-eye-line" data-tooltip="View"></i> View
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>John</td>
                            <td>William</td>
                            <td>1253</td>
                            <td>BRONX</td>
                            <td>58963</td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 ft-12 fw-normal">
                                Active
                              </span>
                            </td>
                            <td className="text-end py-1">
                              <Link
                                className="btn btn-info btn-info-new btn-sm me-1"
                                to="/admin/inservice-system/caregiver-view"
                              >
                                <i className="ri-eye-line" data-tooltip="View"></i> View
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
    </>
  );
};

export default InserviceCaregivers;
