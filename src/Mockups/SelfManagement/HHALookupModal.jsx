import React, { useState } from "react";

export default function HHALookupModal() {
  const [selectedType, setSelectedType] = useState("caregiver");

  return (
    <div
      className="modal fade"
      id="hhaLookupModal"
      tabIndex={-1}
      aria-labelledby="hhaLookupModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header py-2">
            <h5 className="modal-title text-white" id="hhaLookupModalLabel">
              HHA Lookup
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            />
          </div>
          <div className="modal-body pb-1">
            <div className="row g-3 mb-3">
              {/* Select type */}
              <div className="col-md-3">
                <label className="mb-0">Select Type</label>
                <select
                  className="form-select form-select-sm"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="">Select</option>
                  <option value="caregiver">Caregiver</option>
                  <option value="patient">Patient</option>
                </select>
              </div>

              {/* Caregiver code input */}
              {selectedType === "caregiver" && (
                <div className="col-md-3">
                  <label className="form-label mb-0">Caregiver Code</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Enter Caregiver Code"
                  />
                </div>
              )}

              {/* Patient code input */}
              {selectedType === "patient" && (
                <div className="col-md-3">
                  <label className="form-label mb-0">Admission ID</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Enter Admission ID"
                  />
                </div>
              )}

              <div className="col-2 align-self-end">
                <button type="submit" className="btn btn-primary btn-sm">
                  Search
                </button>
              </div>
            </div>

            {/* Caregiver Information */}
            {selectedType === "caregiver" && (
              <div id="caregiverContent" className="caregiver">
                <h6 className="py-2 px-3 mt-2 text-[20px] text-dark caregiverheading">
                  Caregiver Information
                </h6>
                <div className="row py-3">
                  <div className="col-md-4 mb-2">
                    <label className="form-label mb-0">First Name:</label> Smith
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Last Name:</label> Robert
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Caregiver Code:</label>{" "}
                    LQIK863258
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Gender:</label> Male
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Employee Type:</label>{" "}
                    HHA
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Phone:</label>{" "}
                    123-456-7890
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Hire Date:</label>{" "}
                    10/12/2024
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Rehire Date:</label>{" "}
                    10/12/2024
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Language:</label> English
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label mb-0">Last Day Worked:</label>{" "}
                    01/10/2025
                  </div>
                  <div className="col-md-12">
                    <label className="form-label mb-0"> Address:</label> 69 W
                    9th St, New York, NY 10011, USA
                  </div>
                </div>
              </div>
            )}

            {/* Patient Information */}
            {selectedType === "patient" && (
              <div id="patientContent" className="patient">
                <h6 className="py-2 px-3 mt-2 text-[20px] text-[#405189] caregiverheading">
                  Patient Information
                </h6>
                <div className="row py-3">
                  <div className="col-md-4 mb-2">
                    <strong>First Name:</strong> Robert
                  </div>
                  <div className="col-md-4 mb-3">
                    <strong>Last Name:</strong> Brown
                  </div>
                  <div className="col-md-4 mb-3">
                    <strong>Admission ID:</strong> UHNQU52369
                  </div>
                  <div className="col-md-4 mb-3">
                    <strong>Gender:</strong> Male
                  </div>
                  <div className="col-md-4 mb-3">
                    <strong>Accepted Services:</strong> N/A
                  </div>
                  <div className="col-md-4 mb-3">
                    <strong>Phone:</strong> 452-236-7890
                  </div>
                  <div className="col-md-4 mb-3">
                    <strong>Language:</strong> English
                  </div>
                  <div className="col-md-12">
                    <strong> Address:</strong> 33 3rd Ave, New York, NY 10003,
                    USA
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="d-flex justify-content-end bg-light mb-0 py-2 pe-3">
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
    </div>
  );
}
