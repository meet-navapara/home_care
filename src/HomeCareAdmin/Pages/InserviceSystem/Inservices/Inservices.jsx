import React from "react";

import InserviceFilter from "./InserviceFilter";
import InserviceTopNav from "../InserviceTopNav";

import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Pagination from "../../../../Utility/Pagination/Pagination";

const Inservices = () => {
  return (
    <>
      <UseTitle formattedTitle={"Caregivers | Inservice System"} />
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-3  ">
            <InserviceFilter />
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-1 p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th width="10%">Caregiver Code</th>
                            <th width="10%">Inservice ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Bundle Title</th>
                            <th width="10%">Bundle Complete Date</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>12563</td>
                            <td>856932</td>
                            <td>John</td>
                            <td>William</td>
                            <td>Q5 - 2024 Inservice Bundl</td>
                            <td>10/15/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">
                                In-Propress
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>856932</td>
                            <td>John</td>
                            <td>William</td>
                            <td>Q5 - 2024 Inservice Bundl</td>
                            <td>10/15/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">
                                Completed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>856932</td>
                            <td>John</td>
                            <td>William</td>
                            <td>Q5 - 2024 Inservice Bundl</td>
                            <td>10/15/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">
                                Completed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>856932</td>
                            <td>John</td>
                            <td>William</td>
                            <td>Q5 - 2024 Inservice Bundl</td>
                            <td>10/15/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-danger text-danger px-1 me-2 mb-1 ft-12 fw-normal">
                                In-Propress
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>856932</td>
                            <td>John</td>
                            <td>William</td>
                            <td>Q5 - 2024 Inservice Bundl</td>
                            <td>10/15/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">
                                Completed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>856932</td>
                            <td>John</td>
                            <td>William</td>
                            <td>Q5 - 2024 Inservice Bundl</td>
                            <td>10/15/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">
                                Completed
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>856932</td>
                            <td>John</td>
                            <td>William</td>
                            <td>Q5 - 2024 Inservice Bundl</td>
                            <td>10/15/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-danger text-danger p-1 me-2 mb-1 ft-12 fw-normal">
                                In-Propress
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td>12563</td>
                            <td>856932</td>
                            <td>John</td>
                            <td>William</td>
                            <td>Q5 - 2024 Inservice Bundl</td>
                            <td>10/15/2025</td>
                            <td className="text-center p-0">
                              <span className="badge border border-info text-info px-1 me-2 mb-1 fw-normal ft-12">
                                Completed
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

export default Inservices;
