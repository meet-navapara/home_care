import React, { useState } from "react";

export default function ReferralsFilter() {
  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    phone1: "",
    phone2: "",
    smsConsent: "",
    emailConsent: "",
  });

  const [isFilterOpen, setIsFilterOpen] = useState(true); // 👈 accordion state

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilter = (e) => {
    e.preventDefault();
    // filter logic
  };

  const handleReset = () => {
    setFilters({
      firstName: "",
      lastName: "",
      phone1: "",
      phone2: "",
      smsConsent: "",
      emailConsent: "",
    });
  };

  return (
      <div className="mb-3">
      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
      {/* 🔽 FILTER CARD as Accordion */}
      <div className="accordion  accordion-flush" id="filterAccordion">
        <div className="accordion-item">
          {/* HEADER */}
          <h2 className="accordion-header" id="headingOne">
            <button
              className="accordion-button collapsed px-3 py-2"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="false"
              aria-controls="collapseOne"
            >
                 <h5 className="mb-0">Filter</h5>
            </button>
          </h2>

          {/* BODY */}
          <div
            id="collapseOne"
            className="accordion-collapse visible collapse"
            aria-labelledby="headingOne"
            data-bs-parent="#filterAccordion"
          >
            <div className="accordion-body">
              {/* 🔽 YOUR FILTER FORM HERE */}
              <form>
                <div className="row g-3 align-items-end">
                  <div className="col-md-2">
                    <label className="form-label mb-1 small">Last Name</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                    />
                  </div>

                  <div className="col-md-2">
                    <label className="form-label mb-1 small">First Name</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                    />
                  </div>

                  <div className="col-md-2">
                    <label className="form-label mb-1 small">Phone 1</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                    />
                  </div>

                  <div className="col-md-2">
                    <label className="form-label mb-1 small">Phone 2</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                    />
                  </div>

                  <div className="col-md-2">
                    <label className="form-label mb-1 small">
                      Text Messaging Consent
                    </label>
                    <select className="form-select form-select-sm">
                      <option value="">All</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>

                  <div className="col-md-2">
                    <label className="form-label mb-1 small">
                      Email Consent
                    </label>
                    <select className="form-select form-select-sm">
                      <option value="">All</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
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
              </form>
            </div>
          </div>
        </div>
      </div>
  </div>
</div>
</div>
  );
}
