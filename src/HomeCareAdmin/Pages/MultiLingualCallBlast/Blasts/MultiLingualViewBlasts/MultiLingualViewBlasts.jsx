import React from "react";
import { Link } from "react-router-dom";

export default function MultiLingualViewBlasts() {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mb-1 mt-3">
              <div className="col text-end">
                <Link
                  className={`btn btn-danger btn-danger-new shadow  btn-xs ft-13 btn-padding`}
                  to="/admin/multi-lingual-call-blast/blasts"
                >
                  Back to Blast
                </Link>
              </div>
            </div>
            <div className="row mt-2">
              <div className="col-xl-12">
                <div className="row">
                  <div className="col-xl-12">
                    <div className="card">
                      <div className="card-header bg-info-subtle p-2 px-3">
                        <div className="row">
                          <div className="col-xl-12">
                            <label className="fs-14 mb-0 fw-normal" htmlFor="">
                              Name :
                            </label>
                            <span className="fs-16 fw-semibold ms-1 ">
                              Timesheet Needed
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="card-body ticket-view-text p-3 pt-1">
                        <div className="row">
                          <div className="col-12">
                            <ul className="ps-0 mb-0">
                              <li className="row py-2">
                                <label className="form-label mb-0 custom-label col-2 text-dark">
                                  Language :
                                </label>
                                <p className="mb-0 col-8"> English</p>
                              </li>
                              <li className="row bg-light py-2">
                                <label className="form-label mb-0 custom-label col-2 text-dark">
                                  Date:
                                </label>
                                <p className="mb-0 col-8"> 12/12/2024</p>
                              </li>
                              <li className="row py-2">
                                <label className="form-label mb-0 custom-label col-2 text-dark">
                                  Status:
                                </label>
                                <p className="mb-0 col-8">
                                  {" "}
                                  Send: <b>50</b>{" "}
                                  <span className="ms-3">
                                    Failed: <b>50</b>
                                  </span>
                                </p>
                              </li>
                              <li className="row bg-light py-2">
                                <label className="form-label mb-0 custom-label col-2 text-dark">
                                  Message:{" "}
                                </label>
                                <p className="mb-0 col-10 lh-lg">
                                  {" "}
                                  It is a long established fact that a reader
                                  will be distracted by the readable content of
                                  a page when looking at its layout. The point
                                  of using Lorem Ipsum is that it has a
                                  more-or-less normal distribution of letters,
                                  as opposed to using 'Content here, content
                                  here', making it look like readable English.
                                  Many desktop publishing packages and web page
                                  editors now use Lorem Ipsum as their default
                                  model text, and a search for 'lorem ipsum'
                                  will uncover many web sites still in their
                                  infancy. Various versions have evolved over
                                  the years, sometimes by accident, sometimes on
                                  purpose .
                                </p>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- container-fluid --> */}
          </div>
        </div>
        {/* <!-- End Page-content --> */}
      </div>
      {/* <!-- end main content--> */}
    </>
  );
}
