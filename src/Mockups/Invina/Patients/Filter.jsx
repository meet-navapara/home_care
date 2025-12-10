
export default function Filter() {
  return (
    <>
      <div className="my-4">
        <div
          className="card-body accordion accordion-flush sm-pad p-0 filter-block-list"
          id="accordionFlushExample"
        >
          <div className="accordion-item">
            <div className="accordion-header" id="flush-heading1">
              <button
                className="accordion-button collapsed pading-filter-heading border border-top-0 px-3 py-2"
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
              aria-labelledby="flush-heading1"
              data-bs-parent="#accordionFlushExample"
            >
              <div className="accordion-body digital-card-row">
                <div className="row align-items-end gy-1">
                  <div className="col-auto mb-1">
                    <label className="mb-0" htmlFor="category">
                      Intake ID
                    </label>
                    <input
                      type="text"
                      name="IntakeId"
                      value=""
                      className="form-control form-control-sm w-100"
                    />
                  </div>
                  <div className="col-md-2 mb-1">
                    <label className="mb-0" htmlFor="CaregiverCode">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="CaregiverCode"
                      value=""
                      className="form-control form-control-sm w-100"
                    />
                  </div>
                  <div className="col-md-2 mb-1">
                    <label className="mb-0" htmlFor="CaregiverCode">
                      Middle Name
                    </label>
                    <input
                      type="text"
                      name="CaregiverCode"
                      value=""
                      className="form-control form-control-sm w-100"
                    />
                  </div>
                  <div className="col-md-2 mb-1">
                    <label className="mb-0" htmlFor="CaregiverCode">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="CaregiverCode"
                      value=""
                      className="form-control form-control-sm w-100"
                    />
                  </div>
                  <div className="col-md-2 mb-1">
                    <label className="mb-0" htmlFor="CaregiverCode">
                      DOB
                    </label>
                    <input
                      type="Date"
                      name="CaregiverCode"
                      value=""
                      className="form-control form-control-sm w-100"
                    />
                  </div>
                  <div className="col-md-2 mb-1">
                    <label className="mb-0" htmlFor="CaregiverCode">
                      Gender
                    </label>
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                    >
                      <option selected>Select</option>
                      <option value={1}>Male</option>
                      <option value={2}>Female</option>
                    </select>
                  </div>
                  <div className="col-md-2 mb-1">
                    <label className="mb-0" htmlFor="CaregiverCode">
                      Primary Language
                    </label>
                    <select
                      className="form-select form-select-sm"
                      aria-label="Default select example"
                    >
                      <option selected>Select</option>
                      <option value={1}>English</option>
                      <option value={2}>Spanish</option>
                    </select>
                  </div>
                  <div className="col-md-2 mb-1">
                    <label className="mb-0" htmlFor="CaregiverCode">
                      Address
                    </label>
                    <input
                      type="text"
                      name="CaregiverCode"
                      value=""
                      className="form-control form-control-sm w-100"
                    />
                  </div>
                  <div className="col-md-2 mb-1">
                    <label className="mb-0" htmlFor="CaregiverCode">
                      Email
                    </label>
                    <input
                      type="text"
                      name="CaregiverCode"
                      value=""
                      className="form-control form-control-sm w-100"
                    />
                  </div>
                  <div className="col-xl-auto flex items-center mb-1 col-sm-6">
                    <div>
                      <button
                        type="button"
                        className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"
                      >
                        Filter
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-danger btn-danger-new fs-13"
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
