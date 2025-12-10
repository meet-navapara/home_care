import React from "react";

export default function Filter() {
  return (
    <div className="mb-3">
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          <div className="accordion accordion-flush" id="userFilterAccordion">
            <div className="accordion-item">
              <h2 className="accordion-header" id="userFilterHeading">
                <button
                  className="accordion-button collapsed px-3 py-2"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#userFilterCollapse"
                  aria-expanded="false"
                  aria-controls="userFilterCollapse"
                >
                   <h5 className="mb-0">Filter</h5>
                </button>
              </h2>

              <div
                id="userFilterCollapse"
                className="accordion-collapse collapse visible"
                aria-labelledby="userFilterHeading"
                data-bs-parent="#userFilterAccordion"
              >
                <div className="accordion-body p-3">
                  <div className="row gy-2">
                    <div className="col-md-3">
                      <label className="form-label mb-0">Role</label>
                      <select className="form-select form-select-sm">
                        <option value="">All</option>
                        <option value="Admin">Admin</option>
                        <option value="Coordinator">Coordinator</option>
                        <option value="Viewer">Viewer</option>
                      </select>
                    </div>

                    <div className="col-md-3">
                      <label className="form-label mb-0">
                        First / Last Name
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search by name"
                      />
                    </div>

                    <div className="col-md-3">
                      <label className="form-label mb-0">Email</label>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search by email"
                      />
                    </div>

                    <div className="col-md-2">
                      <label className="form-label mb-0">Status</label>
                      <select className="form-select form-select-sm">
                        <option value="">All</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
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
      </div>
    </div>
  );
}
