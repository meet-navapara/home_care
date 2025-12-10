import React from "react";
import NavTop from "../NavTop/NavTop";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function DocumentRecieved() {
  return (
    <>
      <UseTitle formattedTitle="Document Received | Recruiting Onboarding System" />
      <div className="main-content">
        <div className="page-content pb-[35px]">
          {/*main contanet start*/}
          <div className="container-fluid">
            <div className="card mb-2 mt-3">
              <div
                className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
                id="accordionFlushExample"
              >
                <div className="accordion-item ">
                  <div className="accordion-header" id="flush-heading1">
                    <button
                      className="accordion-button collapsed pading-filter-heading border p-2"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapse1"
                      aria-expanded="false"
                      aria-controls="flush-collapse1"
                    >
                      <h5 className="mb-0">Filter</h5>
                    </button>
                  </div>
                  <div
                    id="flush-collapse1"
                    className="accordion-collapse visible collapse"
                    aria-labelledby="flush-heading2"
                    data-bs-parent="#accordionFlushExample"
                  >
                    <div className="accordion-body">
                      <div className="row gy-1 align-items-center">
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Submitted Date
                          </label>
                          <input
                            className="form-control form-control-sm w-100 w-100 input-daterange-datepicker"
                            type="text"
                            name="daterange"
                            defaultValue="01/01/2024 - 03/15/2024"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Location
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Recruiter
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Applicant
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Status
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option selected>Select</option>
                            <option>Active</option>
                            <option>Pending</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Discpline
                          </label>
                          <select
                            className="form-select form-select-sm"
                            aria-label="Default select example"
                          >
                            <option>Select</option>
                            <option>All</option>
                          </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Onboarder
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Job Source
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                          <label className="mb-0" htmlFor="inp-ext">
                            Campaign
                          </label>
                          <input
                            type="text"
                            className="form-control form-control-sm w-100 w-100"
                            id="exampleFormControlInput1"
                          />
                        </div>
                        <div className="col-xl-auto col-sm-6">
                          <div className="pt-18">
                            <button
                              type="submit"
                              className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                            >
                              Filter
                            </button>
                            <button
                              type="submit"
                              className="btn btn-sm fs-13 btn-danger btn-danger-new"
                            >
                              Reset
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* search filter end */}
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="text-dark">
                            <th>Applicant ID</th>
                            <th>Applicant Name</th>
                            <th>Dpcs To Approve</th>
                            <th>Location</th>
                            <th>Onboarder</th>
                            <th>Job Source</th>
                            <th>Recruiter</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>12514</td>
                            <td>Elizabeth</td>
                            <td>10</td>
                            <td>NY</td>
                            <td>James</td>
                            <td>Training</td>
                            <td> Rosy Ray</td>
                          </tr>
                          <tr>
                            <td>25145</td>
                            <td>Alex</td>
                            <td>12</td>
                            <td>Brooklyn</td>
                            <td>Lisa Brown</td>
                            <td>Training</td>
                            <td>Joseph Jack</td>
                          </tr>
                          <tr>
                            <td>36251</td>
                            <td>Elen Jack</td>
                            <td>20</td>
                            <td>NY</td>
                            <td>Mary Johnson</td>
                            <td>Training</td>
                            <td>Michael Williams</td>
                          </tr>
                          <tr>
                            <td>25142</td>
                            <td>Linda Brown</td>
                            <td>15</td>
                            <td>NY</td>
                            <td>David Jones</td>
                            <td>Training</td>
                            <td>Patricia Garcia</td>
                          </tr>
                          <tr>
                            <td>2514</td>
                            <td>Robert Miller</td>
                            <td>10</td>
                            <td>NY</td>
                            <td>Jennifer Davis</td>
                            <td>Training</td>
                            <td>William Rodriguez</td>
                          </tr>
                          <tr>
                            <td>12514</td>
                            <td>Elizabeth</td>
                            <td>10</td>
                            <td>NY</td>
                            <td>James</td>
                            <td>Training</td>
                            <td>Rosy Ray</td>
                          </tr>
                          <tr>
                            <td>12514</td>
                            <td>Elizabeth</td>
                            <td>10</td>
                            <td>NY</td>
                            <td>James</td>
                            <td>Training</td>
                            <td> Rosy Ray</td>
                          </tr>
                          <tr>
                            <td>25145</td>
                            <td>Alex</td>
                            <td>12</td>
                            <td>Brooklyn</td>
                            <td>Lisa Brown</td>
                            <td>Training</td>
                            <td>Joseph Jack</td>
                          </tr>
                          <tr>
                            <td>36251</td>
                            <td>Elen Jack</td>
                            <td>20</td>
                            <td>NY</td>
                            <td>Mary Johnson</td>
                            <td>Training</td>
                            <td>Michael Williams</td>
                          </tr>
                          <tr>
                            <td>25142</td>
                            <td>Linda Brown</td>
                            <td>15</td>
                            <td>NY</td>
                            <td>David Jones</td>
                            <td>Training</td>
                            <td>Patricia Garcia</td>
                          </tr>
                          <tr>
                            <td>2514</td>
                            <td>Robert Miller</td>
                            <td>10</td>
                            <td>NY</td>
                            <td>Jennifer Davis</td>
                            <td>Training</td>
                            <td>William Rodriguez</td>
                          </tr>
                          <tr>
                            <td>12514</td>
                            <td>Elizabeth</td>
                            <td>10</td>
                            <td>NY</td>
                            <td>James</td>
                            <td>Training</td>
                            <td>Rosy Ray</td>
                          </tr>
                        </tbody>
                        {/* end tbody */}
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <Pagination /> */}
            {/* container-fluid */}
          </div>
        </div>
        {/* End Page-content */}
      </div>
    </>
  );
}
