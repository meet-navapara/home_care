import React from "react";
import InserviceMetrics from "./InserviceMetrics";
import Filter from "./Filter";

import InserviceTopNav from "../InserviceTopNav";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Pagination from "../../../../Utility/Pagination/Pagination";

const InserviceSystemDashboard = () => {
  return (
    <>
      <UseTitle formattedTitle="Dashboard | Inservice System" />
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-2">
            <Filter />
            <InserviceMetrics />

            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-1 p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th width="11%">Caregiver Code</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Video Title</th>
                            <th width="11%">Video Complete Date </th>
                            <th className="text-center p-0">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>50185</td>
                            <td>John</td>
                            <td>William</td>
                            <td>
                              Lorem ipsum, dolor sit amet consectetur
                              adipisicing elit.
                            </td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info p-2 ft-12 fw-medium">
                                <i className="ri-shield-check-line"></i> Completed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>50185</td>
                            <td>John</td>
                            <td>William</td>
                            <td>
                              Lorem ipsum, dolor sit amet consectetur
                              adipisicing elit.
                            </td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info p-2 ft-12 fw-medium">
                                <i className="ri-shield-check-line"></i> Completed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>50185</td>
                            <td>John</td>
                            <td>William</td>
                            <td>
                              Lorem ipsum, dolor sit amet consectetur
                              adipisicing elit.
                            </td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info p-2 ft-12 fw-medium">
                                <i className="ri-shield-check-line"></i> Completed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>50185</td>
                            <td>John</td>
                            <td>William</td>
                            <td>
                              Lorem ipsum, dolor sit amet consectetur
                              adipisicing elit.
                            </td>
                            <td>05/10/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info p-2 ft-12 fw-medium">
                                <i className="ri-shield-check-line"></i> Completed
                              </span>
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

export default InserviceSystemDashboard;
