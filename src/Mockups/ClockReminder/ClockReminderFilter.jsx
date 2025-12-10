import React from "react";

export default function ClockReminderFilter() {
  return (
    <>
      <div className="card my-3">
        <div
          className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
          id="accordionFlushExample"
        >
          <div className="accordion-item">
            <div className="accordion-header" id="flush-heading1">
              <button
                className="accordion-button collapsed pading-filter-heading border"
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
              className="accordion-collapse collapse visible"
              aria-labelledby="flush-heading2"
              data-bs-parent="#accordionFlushExample"
            >
              <div className="accordion-body">
                <div className="row gy-1">
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="admissionId">
                      Admission ID
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      id="admissionId"
                      placeholder=""
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor=" caregiverName">
                      Caregiver Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      id=" caregiverName"
                      placeholder=""
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor=" caregiverCode">
                      Caregiver Code
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      id=" caregiverCode"
                      placeholder=""
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="caregiverPhone">
                      Caregiver Phone
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      id="caregiverPhone"
                      placeholder=""
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="  patientName">
                      Patient Name
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      id="  patientName"
                      placeholder=""
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="apptStart">
                      Visit Date
                    </label>
                    <input
                      type="time"
                      className="form-control form-control-sm"
                      id="apptStart"
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="apptStart">
                      Schedule Time
                    </label>
                    <input
                      type="time"
                      className="form-control form-control-sm"
                      id="apptStart"
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="apptEnd">
                      Visit Time
                    </label>
                    <input
                      type="time"
                      className="form-control form-control-sm"
                      id="apptEnd"
                    />
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="clockStatus">
                      Clock-In/Out Status
                    </label>
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                      id="clockStatus"
                    >
                      <option value="">Select</option>
                      <option>Clocked In</option>
                      <option value="1">Clocked Out</option>
                      <option value="2">Missed</option>
                    </select>
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                    <label className="mb-0" htmlFor="messageSent">
                      Message Sent
                    </label>
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                      id="messageSent"
                    >
                      <option value="">Select</option>
                      <option value="1">Yes</option>
                      <option value="2">No</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <div className="d-flex justify-content-end gap-2">
                      <button
                        type="submit"
                        className="btn btn-primary btn-primary-new btn-sm-new"
                      >
                        Filter
                      </button>

                      <button
                        type="reset"
                        className="btn btn-danger btn-danger-new btn-sm-new"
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
    </>
  );
}
