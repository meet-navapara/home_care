import React from "react";
import BundleDetail from "./BundleDetail";
import CompletedCourses from "./CompletedCourses";
import InserviceTopNav from "../InserviceTopNav";
import { Link } from "react-router-dom";

const InserviceCaregiverView = () => {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <InserviceTopNav />
          <div className="row mt-2">
            <div className="col-auto ms-auto">
              <Link
                className="ft-13 btn btn-danger btn-danger-new btn-padding me-1"
                to="/admin/inservice-system/caregivers"
              >
                <i className="ri-arrow-left-line"></i>
                Back to Caregivers
              </Link>
            </div>
          </div>
          <div className="container-fluid mt-2">
            <div className="row mt-2">
              <div className="col-xl-12">
                <div className="row">
                  <div className="col-xl-12">
                    <div className="card">
                      <div className="card-header bg-info-subtle p-2 px-3">
                        <div className="col-12">
                          <h2 className="fs-18 mb-0 fw-medium">
                            Caregiver Detail
                          </h2>
                        </div>
                      </div>
                      <div className="card-body ticket-view-text pb-2 pt-1">
                        <div className="row">
                          <div className="col-xl-3">
                            <ul className="list-style-1 mb-0">
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Caregiver Code :
                                </label>
                                <p className="mb-0">523658</p>
                              </li>
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Pin :
                                </label>
                                <p className="mb-0">050896</p>
                              </li>
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Hire Date :
                                </label>
                                <p className="mb-0">William</p>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3">
                            <ul className="list-style-1 mb-0">
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  First Name :
                                </label>
                                <p className="mb-0">Robert</p>
                              </li>
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Phone :
                                </label>
                                <p className="mb-0">646-764-7569</p>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3">
                            <ul className="list-style-1 mb-0">
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Middle Name :
                                </label>
                                <p className="mb-0">William</p>
                              </li>
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Zip :
                                </label>
                                <p className="mb-0">10457 </p>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3">
                            <ul className="list-style-1 mb-0">
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Last Name :
                                </label>
                                <p className="mb-0">Robert </p>
                              </li>
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Country :
                                </label>
                                <p className="mb-0">BRONX</p>
                              </li>
                            </ul>
                          </div>
                        </div>
                        <div className="row mt-3 bg-light py-2">
                          <div className="col-xl-3">
                            <ul className="list-style-1 mb-0">
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Office ID :
                                </label>
                                <p className="mb-0">856325</p>
                              </li>
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Employee Status :
                                </label>
                                <p className="mb-0">Active</p>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3">
                            <ul className="list-style-1 mb-0">
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Agency ID :
                                </label>
                                <p className="mb-0">525</p>
                              </li>
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Employment Type :
                                </label>
                                <p className="mb-0">HHA</p>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3">
                            <ul className="list-style-1 mb-0">
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  HHA caregiver id :
                                </label>
                                <p className="mb-0">196325</p>
                              </li>
                            </ul>
                          </div>
                          <div className="col-xl-3">
                            <ul className="list-style-1 mb-0">
                              <li>
                                <label className="form-label mb-0 custom-label fw-semibold">
                                  Employee ID :
                                </label>
                                <p className="mb-0">58963</p>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <BundleDetail />
                    <CompletedCourses />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InserviceCaregiverView;
