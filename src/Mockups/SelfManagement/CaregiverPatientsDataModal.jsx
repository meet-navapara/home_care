import React from "react";
import CustomCalendar from "../../Utility/CustomCalendar/CustomCalendar";

export default function CaregiverPatientsDataModal({ caregiverPatientsLabel }) {
  return (
    <div
      className="modal fade"
      id="searchResult"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabIndex={-1}
      aria-labelledby="staticBackdropLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog searchModal">
        <div className="modal-content">
          <div className="modal-header p-2 pe-3 bg-light">
            <h5 className="modal-title text-white" id="staticBackdropLabel">
              James Smith
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body">
           
            <div className="row">
              <div className="col-12 mb-3">
                <div className="flex gap-4 items-center">
                  <div className="">
                    <h4
                      className="fw-bold mb-0"
                      id="patients-caregiver-modal-label"
                    >
                      {caregiverPatientsLabel} in 10037{" "}
                    </h4>
                  </div>
                  <div className="w-[30%]">
                    <input
                      className="form-control form-control-sm"
                      type="text"
                      placeholder="20 Prescott Place, Brooklyn, NY, USA"
                    />
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="table-responsive tableHomecareList">
                  <table className="table table-striped align-middle mb-0">
                    <thead>
                      <tr>
                        <th>AdmissionID</th>
                        <th>Coordinate</th>
                        <th>Lastname</th>
                        <th>Firstname</th>
                        <th width="15%">Phone</th>
                        <th>Language</th>
                        <th>Distance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            915780
                          </a>
                        </td>
                        <td>Robert</td>
                        <td>Caro</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Carmen
                          </a>
                        </td>
                        <td>212-862-0311</td>
                        <td>English</td>
                        <td>18.1 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            912382
                          </a>
                        </td>
                        <td>William</td>
                        <td>Gainespugh</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Greathan
                          </a>
                        </td>
                        <td>212-862-0501</td>
                        <td />
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            901602
                          </a>
                        </td>
                        <td>Henry</td>
                        <td>Jones</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Elizabeth
                          </a>
                        </td>
                        <td>212-690-6253</td>
                        <td />
                        <td>17.7 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            916046
                          </a>
                        </td>
                        <td>John</td>
                        <td>Mcgee</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Jeffrey
                          </a>
                        </td>
                        <td>646-248-3056</td>
                        <td>English</td>
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            901639
                          </a>
                        </td>
                        <td>Maris</td>
                        <td>Neal</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Fredd
                          </a>
                        </td>
                        <td>646-548-1391</td>
                        <td>English</td>
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            914626
                          </a>
                        </td>
                        <td>Dennis</td>
                        <td>Robinson</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Dennis
                          </a>
                        </td>
                        <td>646-327-1164</td>
                        <td>English</td>
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            917346
                          </a>
                        </td>
                        <td>Maris</td>
                        <td>Sanchezurbaez</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Glenys
                          </a>
                        </td>
                        <td>212-862-2650</td>
                        <td />
                        <td>18.0 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            901361
                          </a>
                        </td>
                        <td>Fredd</td>
                        <td>Teran</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Maria
                          </a>
                        </td>
                        <td>646-524-7846</td>
                        <td />
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            915780
                          </a>
                        </td>
                        <td>Robert</td>
                        <td>Caro</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Carmen
                          </a>
                        </td>
                        <td>212-862-0311</td>
                        <td>English</td>
                        <td>18.1 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            912382
                          </a>
                        </td>
                        <td>William</td>
                        <td>Gainespugh</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Greathan
                          </a>
                        </td>
                        <td>212-862-0501</td>
                        <td />
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            901602
                          </a>
                        </td>
                        <td>Henry</td>
                        <td>Jones</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Elizabeth
                          </a>
                        </td>
                        <td>212-690-6253</td>
                        <td />
                        <td>17.7 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            916046
                          </a>
                        </td>
                        <td>John</td>
                        <td>Mcgee</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Jeffrey
                          </a>
                        </td>
                        <td>646-248-3056</td>
                        <td>English</td>
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            901639
                          </a>
                        </td>
                        <td>Maris</td>
                        <td>Neal</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Fredd
                          </a>
                        </td>
                        <td>646-548-1391</td>
                        <td>English</td>
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            914626
                          </a>
                        </td>
                        <td>Dennis</td>
                        <td>Robinson</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Dennis
                          </a>
                        </td>
                        <td>646-327-1164</td>
                        <td>English</td>
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            917346
                          </a>
                        </td>
                        <td>Maris</td>
                        <td>Sanchezurbaez</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Glenys
                          </a>
                        </td>
                        <td>212-862-2650</td>
                        <td />
                        <td>18.0 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            901361
                          </a>
                        </td>
                        <td>Fredd</td>
                        <td>Teran</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Maria
                          </a>
                        </td>
                        <td>646-524-7846</td>
                        <td />
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            917346
                          </a>
                        </td>
                        <td>Maris</td>
                        <td>Sanchezurbaez</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Glenys
                          </a>
                        </td>
                        <td>212-862-2650</td>
                        <td />
                        <td>18.0 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            901361
                          </a>
                        </td>
                        <td>Fredd</td>
                        <td>Teran</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Maria
                          </a>
                        </td>
                        <td>646-524-7846</td>
                        <td />
                        <td>18.2 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            917346
                          </a>
                        </td>
                        <td>Maris</td>
                        <td>Sanchezurbaez</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Glenys
                          </a>
                        </td>
                        <td>212-862-2650</td>
                        <td />
                        <td>18.0 mi</td>
                      </tr>
                      <tr>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            901361
                          </a>
                        </td>
                        <td>Fredd</td>
                        <td>Teran</td>
                        <td>
                          <a className="text-primary fw-semibold" href="#">
                            Maria
                          </a>
                        </td>
                        <td>646-524-7846</td>
                        <td />
                        <td>18.2 mi</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="card">
                  <div className="card-content">
                    <div className="card-body calendar-body border">
                      <CustomCalendar />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-footer bg-light py-2">
          <button
            type="button"
            className="btn btn-info py-1"
            data-bs-dismiss="modal"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
