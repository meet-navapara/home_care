import React from "react";
import InserviceTopNav from "../../InserviceTopNav";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
import PayCodeFilter from "./PayCodeFilter";
import Pagination from "../../../../../Utility/Pagination/Pagination";
import { Link } from "react-router-dom";
import AddPayCodeModel from "./AddPayCodeModel";
import EditPayCodeModel from "./EditPayCodeModel";

const PayCode = () => {
  return (
    <>
      <UseTitle formattedTitle={"Pay Code | Inservice System"} />
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav/>
          <div className="container-fluid mt-3">
            <PayCodeFilter/>
            <div className=" mt-sm-0 mt-3 align-items-center text-right">
                <Link className="btn-xs btn btn-primary btn-primary-new btn-padding me-2" 
                to="/admin/inservice-system/add-bundle" data-bs-toggle="modal" data-bs-target="#AddPayCode">
                    <i className="ri-add-box-line"></i> Add New Pay Code
                </Link>
                <Link className="btn-xs btn btn-info btn-info-new btn-padding">
                  <i className="ri-export-line"></i> Export
                </Link>
                </div>
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-1 p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>Office ID</th>
                            <th>Office Name</th>
                            <th>Employment Type</th>
                            <th>Discipline to Pay</th>
                            <th>Pay Code</th>
                            <th>Pay Code ID</th>
                            <th className='w-110'>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>58523</td>
                            <td>PeopleCare</td>
                            <td>HHA</td>
                            <td>People Care</td>
                            <td>PeopleCare In Service - NYC</td>
                            <td>85636587</td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#EditPayCode">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>58523</td>
                            <td>PeopleCare</td>
                            <td>HHA</td>
                            <td>People Care</td>
                            <td>PeopleCare In Service - NYC</td>
                            <td>85636587</td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#EditPayCode">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>58523</td>
                            <td>PeopleCare</td>
                            <td>HHA</td>
                            <td>People Care</td>
                            <td>PeopleCare In Service - NYC</td>
                            <td>85636587</td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#EditPayCode">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>58523</td>
                            <td>PeopleCare</td>
                            <td>HHA</td>
                            <td>People Care</td>
                            <td>PeopleCare In Service - NYC</td>
                            <td>85636587</td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#EditPayCode">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>58523</td>
                            <td>PeopleCare</td>
                            <td>HHA</td>
                            <td>People Care</td>
                            <td>PeopleCare In Service - NYC</td>
                            <td>85636587</td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#EditPayCode">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>58523</td>
                            <td>PeopleCare</td>
                            <td>HHA</td>
                            <td>People Care</td>
                            <td>PeopleCare In Service - NYC</td>
                            <td>85636587</td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#EditPayCode">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
                              </Link>
                               <Link className="btn btn-danger btn-danger-new btn-sm me-1">
                                <i className="ri-delete-bin-line" data-tooltip="Delete"></i>
                              </Link>
                            </td>
                          </tr>
                          <tr>
                            <td>58523</td>
                            <td>PeopleCare</td>
                            <td>HHA</td>
                            <td>People Care</td>
                            <td>PeopleCare In Service - NYC</td>
                            <td>85636587</td>
                            <td className="text-end py-1">
                              <Link className="btn btn-info btn-info-new btn-sm me-1"
                                data-bs-toggle="modal" data-bs-target="#EditPayCode">
                                <i className="ri-edit-box-line" data-tooltip="Edit"></i>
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
                <Pagination/>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AddPayCodeModel/>
      <EditPayCodeModel/>
    </>
  );
};

export default PayCode;
