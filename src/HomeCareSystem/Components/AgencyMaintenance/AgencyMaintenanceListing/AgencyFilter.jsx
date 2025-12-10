import React from "react";

export default function AgencyFilter({
  handleFilterChange,
  listingFilter,
  handleFilterReset,
  agencyListing,
  setSearchParams,
}) {
  const applyFilters = () => {
    setSearchParams(listingFilter); // Update the URL with filter parameters
    agencyListing(listingFilter); // Call API after updating the URL
  };

  return (
    <div className="row gy-1">
      <div className="col-xl-2 col-sm-6 mb-2">
        <label className="mb-0" htmlFor="AgencyName">
          Agency Name
        </label>
        <input
          autoComplete="off"
          type="text"
          name="OrgName"
          value={listingFilter?.OrgName}
          className="form-control form-control-sm w-100 w-100"
          id="AgencyName"
          placeholder="Agency Name"
          onChange={handleFilterChange}
        />
      </div>
      <div className="col-xl-2 col-sm-6 mb-2">
        <label className="mb-0" htmlFor="contactName">
          Contact Name
        </label>
        <input
          autoComplete="off"
          type="text"
          name="ContactName"
          value={listingFilter.ContactName}
          className="form-control form-control-sm w-100 w-100"
          id="contactName"
          placeholder="Contact Name"
          onChange={handleFilterChange}
        />
      </div>
      <div className="col-xl-2 col-sm-6 mb-2">
        <label className="mb-0" htmlFor="email">
          Email
        </label>
        <input
          autoComplete="off"
          type="text"
          name="Email"
          value={listingFilter.Email}
          className="form-control form-control-sm w-100 w-100"
          id="email"
          placeholder="Email"
          onChange={handleFilterChange}
        />
      </div>
      <div className="col-xl-2 col-sm-6 mb-2">
        <label className="mb-0" htmlFor="phone">
          Phone
        </label>
        <input
          autoComplete="off"
          type="text"
          name="Phone"
          value={listingFilter.Phone}
          className="form-control form-control-sm w-100 w-100"
          id="phone"
          placeholder="Phone"
          onChange={handleFilterChange}
        />
      </div>
      <div className="col-xl-auto col-sm-6">
        <div className="pt-lg-mn-15 flex gap-1">
          <button
            type="button"
            className="btn btn-primary btn-primary-new btn-sm-new"
            onClick={() => applyFilters()} // Trigger the API with current filter values
          >
            Filter
          </button>
          <button
            type="button"
            className="btn btn-sm-new btn-danger btn-danger-new"
            onClick={handleFilterReset} // Reset the filter values
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
