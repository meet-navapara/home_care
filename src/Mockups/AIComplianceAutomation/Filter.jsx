import React from 'react'

export default function Filter() {
  return (
    <>
      <div className="mb-3 mt-2">
          <div
            className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
            id="accordionFlushExample"
          >
            <div className="accordion-item">
              <div className="accordion-header" id="flush-heading1">
                <button
                  className="accordion-button collapsed pading-filter-heading border border-top-0 p-2"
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
                className="accordion-collapse border-end border-bottom border-start visible collapse"
                aria-labelledby="flush-heading2"
                data-bs-parent="#accordionFlushExample"
              >
                <div className="accordion-body digital-card-row">
                  <div className="row align-items-end gy-1">
                    <div className="col-md-2 mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">All Document Type</label>
                        <select className="form-select form-select-sm" aria-label="Default select example">
                            <option selected>Select</option>
                            <option value={1}>I-9 Employment Eligibility Verification</option>
                            <option value={2}>CPR Certification</option>
                            <option value={2}>Nursing Licenses</option>
                            <option value={2}>Malpractice Insurance</option>
                            <option value={2}>Annual Health Assessments</option>
                            <option value={2}>TB Screening</option>
                            <option value={2}>Drug Screening </option>
                        </select>
                    </div>
                    <div className="col-auto mb-1">
           
                      <label className="mb-0" htmlFor="category">Caregiver Name</label>
                      <input type="text" name="CaregiverName" value="" className="form-control form-control-sm w-100"/>
                    </div>
                    <div className="col-md-2 mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">Code</label>
                      <input type="text" name="CaregiverCode" value=""
                        className="form-control form-control-sm w-100"/>
                    </div>
                    <div className="col-md-2 mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">Phone number</label>
                      <input type="number" name="CaregiverCode" value=""
                        className="form-control form-control-sm w-100"/>
                    </div>
                    <div className="col-md-2 mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">Compliance item name</label>
                      <input type="text" name="CaregiverCode" value=""
                        className="form-control form-control-sm w-100"/>
                    </div>
                    <div className="col-md-2 mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">Due date</label>
                      <input type="Date" name="CaregiverCode" value=""
                        className="form-control form-control-sm w-100"/>
                    </div>
                    <div className="col-md-2 mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">Upload Status</label>
                        <select className="form-select form-select-sm" aria-label="Default select example">
                            <option selected>Select</option>
                            <option value={1}>Not Sent</option>
                            <option value={2}>Link Sent</option>
                            <option value={2}>Uploaded/ Pending Review</option>
                            <option value={2}>Approved</option>
                            <option value={2}>Rejected</option>
                        </select>
                    </div>
                    <div className="col-md-2 mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">AI Score</label>
                      <input type="text" name="CaregiverCode" value=""
                        className="form-control form-control-sm w-100"/>
                    </div>
                    <div className="col-md-2 mb-1">
                      <label className="mb-0" htmlFor="CaregiverCode">HHA Status</label>
                        <select className="form-select form-select-sm" aria-label="Default select example">
                            <option selected>Select</option>
                            <option value={1}>Pushed</option>
                            <option value={1}>Pending</option>
                            <option value={2}>Not Pushed</option>
                        </select>
                    </div>
                    <div className="col-xl-auto flex items-center mb-1 col-sm-6">
                      <div>
                        <button type="button"
                          className="btn btn-primary btn-primary-new btn-sm fs-13 me-1">
                          Filter
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-danger btn-danger-new fs-13">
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
  )
}
