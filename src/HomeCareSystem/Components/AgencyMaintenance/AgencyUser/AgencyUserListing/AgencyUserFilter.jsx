import React from "react";

export default function AgencyUserFilter({
  handleFilterChange,
  listingFilter,
  handleFilterReset,
  agencyUserListing,
  setSearchParams,
}) {
  const applyFilters = () => {
    const { AgencyId, ...updatedFilter } = listingFilter;
    setSearchParams(updatedFilter); // Update the URL with filter parameters
    agencyUserListing(listingFilter); // Call API after updating the URL
  };
  return (
    <div>
      <div className="row gy-2">
        <div className="col-xxl-2 col-md-6">
          <div>
            <label htmlFor="basiInput" className="form-label mb-0">
              First Name
            </label>
            <input
              type="text"
              name="FirstName"
              value={listingFilter?.FirstName}
              onChange={handleFilterChange}
              className="form-control form-control-sm w-100 w-100"
              id="basiInput"
            />
          </div>
        </div>
        <div className="col-xxl-2 col-md-6">
          <div>
            <label htmlFor="basiInput" className="form-label mb-0">
              Last Name
            </label>
            <input
              type="text"
              name="LastName"
              value={listingFilter?.LastName}
              onChange={handleFilterChange}
              className="form-control form-control-sm w-100 w-100"
              id="basiInput"
            />
          </div>
        </div>
        <div className="col-xxl-2 col-md-6">
          <div>
            <label htmlFor="basiInput" className="form-label mb-0">
              Email
            </label>
            <input
              type="email"
              name="Email"
              value={listingFilter?.Email}
              onChange={handleFilterChange}
              className="form-control form-control-sm w-100 w-100"
              id="basiInput"
            />
          </div>
        </div>

        <div className="col-xxl-2 col-md-6">
          <div>
            <label htmlFor ="true" className="form-label mb-0">
              Status
            </label>
            <select
              className="form-select form-select-sm"
              aria-label="Default select example"
              name="Status"
              value={listingFilter?.Status}
              onChange={handleFilterChange}
            >
              <option value={true}>Active</option>
              <option value={false}>In-Active</option>
            </select>
          </div>
        </div>
        <div className="col-xxl-2 flex items-end col-md-6">
          <div className="pt-lg-mn-15 flex gap-1">
            <button
              type="button"
              className="btn btn-primary btn-primary-new btn-sm fs-13"
              onClick={() => applyFilters()} // Trigger the API with current filter values
            >
              Filter
            </button>
            <button
              type="submit"
              className="btn btn-sm fs-13 btn-danger btn-danger-new"
              onClick={handleFilterReset}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
