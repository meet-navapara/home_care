import React from "react";
import InserviceTopNav from "../InserviceTopNav";
import ManualFilter from "./ManualFilter";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { Link } from "react-router-dom";

const Manual = () => {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-3">
              <ManualFilter/>
              <div className="row">
                <div className="col-xl-12">
                  <div className="card mb-2 h-inherit">
                    <div className="card-body mt-1 p-2">
                      <div className="table-responsive">
                        <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                          <thead className="table-light">
                            <tr className="bg-green">
                              <th width="7%">Caregiver<br/>ID</th>
                              <th width="7%">Caregiver <br/>Code</th>
                              <th width="10%">Caregiver <br/>Name</th>
                              <th width="9%">Office <br/>Name	</th>
                              <th>Employeement <br/>Type</th>
                              <th>Bundle <br/>Title</th>
                              <th>Inservice <br/>Id</th>
                              <th width="10%">Bundle <br/>Complete Date</th>
                              <th>Export Date</th>
                              <th>Export Msg</th>
                              <th>Error Msg</th>
                              <th className="w-130">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                              <tr>
                                <td>12563</td>
                                <td>85696</td>
                                <td>John William</td>
                                <td>NYC (LHCSA)</td>
                                <td>HHA</td>
                                <td>Q2- 2025 In-service Bundle</td>
                                <td>85696</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td> 
                                  <span className="badge border border-danger text-danger p-2">Failure</span>
                                </td>
                                <td>
                                  <span className="w-[23px] h-[23px] bg-[#0a91d5] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                    <i className="ri-arrow-up-line"></i>
                                  </span>
                                  <span className="ms-1 w-[23px] h-[23px] bg-[#9c1510] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                      <i className="ri-arrow-down-line"></i>
                                      </span>
                                </td>
                                <td>
                                    <Link className="btn btn-secondary btn-secondary-new btn-sm me-1 ft-12"
                                        to="">
                                          <i className="ri-arrow-right-up-box-line me-1"></i>Push to HHA
                                    </Link>
                                </td>
                              </tr>
                              <tr>
                                <td>12563</td>
                                <td>85696</td>
                                <td>John William</td>
                                <td>NYC (LHCSA)</td>
                                <td>HHA</td>
                                <td>Q2- 2025 In-service Bundle</td>
                                <td>85696</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td> 
                                    <span className="badge border border-info text-info p-2 me-2 mb-1">Success</span>
                                </td>
                                <td>
                                  <span className="w-[23px] h-[23px] bg-[#0a91d5] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                    <i className="ri-arrow-up-line"></i>
                                  </span>
                                  <span className="ms-1 w-[23px] h-[23px] bg-[#9c1510] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                      <i className="ri-arrow-down-line"></i>
                                      </span>
                                </td>
                                <td>
                                   <span className="badge border border-info text-info p-2 me-2 mb-1">Push</span>
                                    <span className="badge border border-success text-success p-2">Successful</span>
                                </td>
                              </tr>
                              <tr>
                                <td>12563</td>
                                <td>85696</td>
                                <td>John William</td>
                                <td>NYC (LHCSA)</td>
                                <td>HHA</td>
                                <td>Q2- 2025 In-service Bundle</td>
                                <td>85696</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td> 
                                    <span className="badge border border-info text-info p-2 me-2 mb-1">Success</span>
                                </td>
                                <td>
                                  <span className="w-[23px] h-[23px] bg-[#0a91d5] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                    <i className="ri-arrow-up-line"></i>
                                  </span>
                                  <span className="ms-1 w-[23px] h-[23px] bg-[#9c1510] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                      <i className="ri-arrow-down-line"></i>
                                      </span>
                                </td>
                                <td>
                                   <span className="badge border border-info text-info p-2 me-2 mb-1">Push</span>
                                    <span className="badge border border-success text-success p-2">Successful</span>
                                </td>
                              </tr>
                              <tr>
                                <td>12563</td>
                                <td>85696</td>
                                <td>John William</td>
                                <td>NYC (LHCSA)</td>
                                <td>HHA</td>
                                <td>Q2- 2025 In-service Bundle</td>
                                <td>85696</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td> 
                                    <span className="badge border border-info text-info p-2 me-2 mb-1">Success</span>
                                </td>
                                <td>
                                  <span className="w-[23px] h-[23px] bg-[#0a91d5] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                    <i className="ri-arrow-up-line"></i>
                                  </span>
                                  <span className="ms-1 w-[23px] h-[23px] bg-[#9c1510] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                      <i className="ri-arrow-down-line"></i>
                                      </span>
                                </td>
                                <td>
                                   <span className="badge border border-info text-info p-2 me-2 mb-1">Push</span>
                                    <span className="badge border border-success text-success p-2">Successful</span>
                                </td>
                              </tr>
                              <tr>
                                <td>12563</td>
                                <td>85696</td>
                                <td>John William</td>
                                <td>NYC (LHCSA)</td>
                                <td>HHA</td>
                                <td>Q2- 2025 In-service Bundle</td>
                                <td>85696</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td>05/26/2025 <br/>10:05:24 PM</td>
                                <td> 
                                  <span className="badge border border-danger text-danger p-2">Failure</span>
                                </td>
                                <td>
                                  <span className="w-[23px] h-[23px] bg-[#0a91d5] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                    <i className="ri-arrow-up-line"></i>
                                  </span>
                                  <span className="ms-1 w-[23px] h-[23px] bg-[#9c1510] text-white 
                                    rounded-full inline-flex items-center justify-center">
                                      <i className="ri-arrow-down-line"></i>
                                      </span>
                                </td>
                                <td>
                                    <Link className="btn btn-secondary btn-secondary-new btn-sm me-1 ft-12"
                                        to="">
                                          <i className="ri-arrow-right-up-box-line me-1"></i>Push to HHA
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

export default Manual;
