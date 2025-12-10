import React from "react";
import InserviceTopNav from "../../InserviceTopNav";
import UseTitle from "../../../../../Utility/UseTitle/UseTitle";
import Pagination from "../../../../../Utility/Pagination/Pagination";

const HHaTopics = () => {
  return (
    <>
    <UseTitle formattedTitle={"HHA Topics | Inservice System"} />
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="container-fluid mt-3">
              <div>
                 <div className="row">
                  <div className="col-xl-12">
                    <div className="card mb-2 h-inherit">
                      
                      <div className="card-body mt-1 p-2">
                          <label className="form-label mb-0 ft-16">Search</label>
                            <div className="input-group mb-3 w-25">
                              <input type="text" className="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default" />
                            <button className="input-group-text" id="inputGroup-sizing-default"><i className="ri-search-line" data-tooltip="Delete"></i></button>
                          </div>
                        <div className="table-responsive">
                          <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                            <thead className="table-light">
                              <tr className="bg-green">
                                <th width="10%">Topic Id</th>
                                <th>Topic Description</th>
                                <th>Agency Id</th>
                                <th>Office Id</th>
                                <th width="10%">Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>1220632563</td>
                                <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</td>
                                <td>856326</td>
                                <td>854158</td>
                                <td> <span className="ft-13 font-normal badge bg-success text-white p-2 mb-1"><i className="me-1 ri-account-circle-line"></i>Active</span></td>
                              </tr>
                                <tr>
                                <td>1220632563</td>
                                <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</td>
                                <td>856326</td>
                                <td>854158</td>
                                <td> <span className="ft-13 font-normal badge bg-success text-white p-2 mb-1"><i className="me-1 ri-account-circle-line"></i>Active</span></td>
                              </tr>
                                                            <tr>
                                <td>1220632563</td>
                                <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</td>
                                <td>856326</td>
                                <td>854158</td>
                                <td> <span className="ft-13 font-normal badge bg-success text-white p-2 mb-1"><i className="me-1 ri-account-circle-line"></i>Active</span></td>
                              </tr>
                                <tr>
                                <td>1220632563</td>
                                <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</td>
                                <td>856326</td>
                                <td>854158</td>
                                <td> <span className="ft-13 font-normal badge bg-success text-white p-2 mb-1"><i className="me-1 ri-account-circle-line"></i>Active</span></td>
                              </tr>
                                                            <tr>
                                <td>1220632563</td>
                                <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</td>
                                <td>856326</td>
                                <td>854158</td>
                                <td> <span className="ft-13 font-normal badge bg-success text-white p-2 mb-1"><i className="me-1 ri-account-circle-line"></i>Active</span></td>
                              </tr>
                                <tr>
                                <td>1220632563</td>
                                <td>Lorem, ipsum dolor sit amet consectetur adipisicing elit.</td>
                                <td>856326</td>
                                <td>854158</td>
                                <td> <span className="ft-13 font-normal badge bg-success text-white p-2 mb-1"><i className="me-1 ri-account-circle-line"></i>Active</span></td>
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
      </div>
    </>
  );
};

export default HHaTopics;
