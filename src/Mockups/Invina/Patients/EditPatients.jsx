import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EditPatients() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("patient-info");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const RequiredStar = <span className="text-danger ms-1">*</span>;

  const tabs = [
    { id: "patient-info", label: "Patient Info" },
    { id: "emergency-physician", label: "Emergency & Physician Contact" },
    { id: "insurance-eligibility", label: "Insurance & Eligibility Detail" },
    { id: "service-needs", label: "Service Needs Assessment" },
    { id: "required-docs", label: "Required Document" },
    { id: "initial-assessments", label: "Initial Assessment" },
    { id: "ongoing-care", label: "Ongoing Care Requirement" },
  ];
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center my-3">
              <h4 className="mb-0 fw-600">Edit Patient</h4>
              <button
                type="button"
                className="btn btn-sm btn-danger btn-danger-new btn-padding text-white"
                onClick={() => navigate(-1)}
              >
                Back
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="card shadow-sm mb-4 relative">
                <div className="card-body p-3 p-md-4">
                  <ul className="nav nav-tabs gap-y-3 mb-3 small flex-nowrap overflow-auto">
                    {tabs.map((t) => (
                      <li className="nav-item" key={t.id}>
                        <button
                          type="button"
                          className={
                            "px-3 py-2 rounded-top text-nowrap " +
                            (activeTab === t.id
                              ? "bg-[#9c1510] text-white fw-600"
                              : "")
                          }
                          onClick={() => setActiveTab(t.id)}
                        >
                          {t.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <div className="tab-content">
                    {activeTab === "patient-info" && (
                      <div className="tab-pane fade show active">
                        <div className="mb-3 pb-3 mt-4">
                          <h5 className="mb-3 fs-15 text-theme-red fw-600">
                            Profile
                          </h5>
                          <div className="row gy-2">
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                First Name{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="firstName"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Middle Name
                              </label>
                              <input
                                type="text"
                                name="middleName"
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Last Name{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="lastName"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                DOB{RequiredStar}
                              </label>
                              <input
                                type="date"
                                name="dob"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Gender{RequiredStar}
                              </label>
                              <select
                                name="gender"
                                className="form-select form-select-sm"
                                required
                              >
                                <option value="">Select</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                              </select>
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Social Security
                              </label>
                              <input
                                type="text"
                                name="ssn"
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Primary Language
                              </label>
                              <input
                                type="text"
                                name="primaryLanguage"
                                className="form-control form-control-sm"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="mb-3 pb-3">
                          <h5 className="mb-2 fs-15 text-theme-red fw-600">
                            Address
                          </h5>
                          <div className="row gy-2">
                            <div className="col-md-6">
                              <label className="form-label mb-0">
                                Address{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="address1"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label mb-0">
                                Address 2
                              </label>
                              <input
                                type="text"
                                name="address2"
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Apartment Number
                              </label>
                              <input
                                type="text"
                                name="apartmentNumber"
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                City{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="city"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-2">
                              <label className="form-label mb-0">
                                State{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="state"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-2">
                              <label className="form-label mb-0">
                                Zip{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="zip"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-3">
                              <label className="form-label mb-0">County</label>
                              <input
                                type="text"
                                name="county"
                                className="form-control form-control-sm"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="mb-1">
                          <h5 className="mb-2 fs-15 text-theme-red fw-600">
                            Contact Details
                          </h5>
                          <div className="row gy-2">
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Contact Number 1{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="contact1"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Contact Number 2
                              </label>
                              <input
                                type="text"
                                name="contact2"
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Phone Type (Mobile/Home){RequiredStar}
                              </label>
                              <select
                                name="phoneType"
                                className="form-select form-select-sm"
                                required
                              >
                                <option value="">Select</option>
                                <option value="Mobile">Mobile</option>
                                <option value="Home">Home</option>
                                <option value="Work">Work</option>
                              </select>
                            </div>
                            <div className="col-md-6">
                              <label className="form-label mb-0">
                                Email{RequiredStar}
                              </label>
                              <input
                                type="email"
                                name="email"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label mb-0">
                                Preferred Method of Contact{RequiredStar}
                              </label>
                              <select
                                name="preferredContactMethod"
                                className="form-select form-select-sm"
                                required
                              >
                                <option value="">Select</option>
                                <option value="Phone">Phone</option>
                                <option value="Text">Text</option>
                                <option value="Email">Email</option>
                              </select>
                            </div>
                            <div className="col-md-4 mt-3">
                              <div className="d-flex align-items-center justify-content-between">
                                <label className="form-label mb-0 me-2">
                                  Consent to Receive Text Messages{RequiredStar}
                                </label>
                                <div className="form-check form-switch m-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="consentText"
                                    name="consentText"
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="col-md-4 mt-3">
                              <div className="d-flex align-items-center justify-content-between">
                                <label className="form-label mb-0 me-2">
                                  Consent To Receive Emails{RequiredStar}
                                </label>
                                <div className="form-check form-switch m-0">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    id="consentEmail"
                                    name="consentEmail"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTab === "emergency-physician" && (
                      <div className="tab-pane fade show active mt-4">
                        <div className="mb-3 pb-3">
                          <h5 className="mb-2 fs-15 text-theme-red fw-600">
                            Primary Emergency Contact
                          </h5>
                          <div className="row gy-2">
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Full Name{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="primaryEmergencyName"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Relationship to Patient{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="primaryEmergencyRelation"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Phone Number{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="primaryEmergencyPhone"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label mb-0">Email</label>
                              <input
                                type="email"
                                name="primaryEmergencyEmail"
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-md-6">
                              <label className="form-label mb-0">Address</label>
                              <input
                                type="text"
                                name="primaryEmergencyAddress"
                                className="form-control form-control-sm"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="mb-3 pb-3">
                          <h5 className="mb-2 fs-15 text-theme-red fw-600">
                            Secondary Emergency Contact (Optional)
                          </h5>
                          <div className="row gy-2">
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Full Name
                              </label>
                              <input
                                type="text"
                                name="secondaryEmergencyName"
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Relationship to Patient
                              </label>
                              <input
                                type="text"
                                name="secondaryEmergencyRelation"
                                className="form-control form-control-sm"
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Phone Number
                              </label>
                              <input
                                type="text"
                                name="secondaryEmergencyPhone"
                                className="form-control form-control-sm"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="mb-1">
                          <h5 className="mb-2 fs-15 text-theme-red fw-600">
                            Physician Information
                          </h5>
                          <div className="row gy-2">
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Physician Name{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="physicianName"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Physician Phone Number{RequiredStar}
                              </label>
                              <input
                                type="text"
                                name="physicianPhone"
                                className="form-control form-control-sm"
                                required
                              />
                            </div>
                            <div className="col-md-4">
                              <label className="form-label mb-0">
                                Physician Address
                              </label>
                              <input
                                type="text"
                                name="physicianAddress"
                                className="form-control form-control-sm"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTab === "insurance-eligibility" && (
                      <div className="tab-pane fade show active">
                        <h5 className="mb-2 fs-15 text-theme-red fw-600">
                          Insurance & Eligibility Details
                        </h5>
                        <div className="row gy-2 mb-3">
                          <div className="col-md-6">
                            <label className="form-label mb-0">
                              Coverage Type{RequiredStar}
                            </label>
                            <select
                              name="coverageType"
                              className="form-select form-select-sm"
                              required
                            >
                              <option value="">Select</option>
                              <option value="Medicaid">Medicaid</option>
                              <option value="Private Pay">Private Pay</option>
                              <option value="CHCPE">CHCPE</option>
                              <option value="PCA Waiver">PCA Waiver</option>
                              <option value="CFC">CFC</option>
                              <option value="LTC">LTC Insurance</option>
                            </select>
                          </div>
                          <div className="col-md-3">
                            <label className="form-label mb-0">
                              Status{RequiredStar}
                            </label>
                            <select
                              name="coverageStatus"
                              className="form-select form-select-sm"
                              required
                            >
                              <option value="">Select</option>
                              <option value="Active">Active</option>
                              <option value="Inactive">Inactive</option>
                            </select>
                          </div>
                        </div>
                        <div className="row gy-2 mb-3">
                          <div className="col-md-3">
                            <div className="form-check mt-2">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="MedicaidHusky"
                                name="medicaidHusky"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="MedicaidHusky"
                              >
                                Medicaid/HUSKY
                              </label>
                            </div>
                          </div>
                          <div className="col-md-3">
                            <div className="form-check mt-2">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="CHCPE"
                                name="chcpe"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="CHCPE"
                              >
                                CHCPE
                              </label>
                            </div>
                          </div>
                          <div className="col-md-3">
                            <div className="form-check mt-2">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="PCAWaiver"
                                name="pcaWaiver"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="PCAWaiver"
                              >
                                PCA Waiver
                              </label>
                            </div>
                          </div>
                          <div className="col-md-3">
                            <div className="form-check mt-2">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="CFCServices"
                                name="cfcServices"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="CFCServices"
                              >
                                CFC Services
                              </label>
                            </div>
                          </div>
                          <div className="col-md-3">
                            <div className="form-check mt-2">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="LTC"
                                name="ltc"
                              />
                              <label className="form-check-label" htmlFor="LTC">
                                Long-Term Care
                              </label>
                            </div>
                          </div>
                          <div className="col-md-3">
                            <div className="form-check mt-2">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="PrivatePay"
                                name="privatePay"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="PrivatePay"
                              >
                                Private Pay
                              </label>
                            </div>
                          </div>
                          <div className="col-md-3">
                            <div className="form-check mt-2">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id="accessagency"
                                name="accessagency"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="accessagency"
                              >
                                Access Agency
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="row gy-2">
                          <div className="col-md-4">
                            <label className="form-label mb-0">
                              Authorization/Start Date (if applicable)
                            </label>
                            <input
                              type="date"
                              name="authStartDate"
                              className="form-control form-control-sm"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                    {activeTab === "service-needs" && (
                      <div className="tab-pane fade show active">
                        <h5 className="mb-2 fs-15 text-theme-red fw-600">
                          Service Needs Assessment
                        </h5>
                        <div className="row gy-2">
                          {[
                            "Personal Care Services (PCS) - Hands-on ADL assistance",
                            "Companion Services - Supervision and socialization only",
                            "Homemaker Services - Light housekeeping and meal prep",
                            "Adult Family Living (AFL) - 24/7 live-in care",
                            "Respite Care - Relief for family caregivers",
                            "Chore Services - Heavy cleaning and yard work",
                            "CFC Self-Directed - Patient manages own care",
                          ].map((label, idx) => (
                            <div className="col-md-6" key={idx}>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id={`service-${idx}`}
                                  name="serviceNeeds"
                                  value={label}
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor={`service-${idx}`}
                                >
                                  {label}
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {activeTab === "required-docs" && (
                      <div className="tab-pane fade show active">
                        <h5 className="mb-2 fs-15 text-theme-red fw-600">
                          Required Documents Confirmation
                        </h5>
                        <p className="small text-muted mb-2">
                          Set status for each required document (Signed /
                          Completed).
                        </p>
                        {[
                          "Nonmedical Care Written Notice",
                          "Service Agreement / Contract",
                          "Person-Centered Care Plan",
                          "HIPAA Privacy Notice",
                          "Client Rights & Responsibilities",
                          "Emergency Contact Form",
                          "Physician Contact Information Verified",
                        ].map((doc, idx) => (
                          <div
                            className="row gy-1 align-items-center mb-2"
                            key={idx}
                          >
                            <div className="col-md-3">
                              <label className="form-label mb-0">{doc}</label>
                            </div>
                            <div className="col-md-3">
                              <select
                                className="form-select form-select-sm"
                                name={`docStatus_${idx}`}
                              >
                                <option value="">Select Status</option>
                                <option value="Signed">Signed</option>
                                <option value="Completed">Completed</option>
                                <option value="Pending">Pending</option>
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {activeTab === "initial-assessments" && (
                      <div className="tab-pane fade show active">
                        <h5 className="mb-2 fs-15 text-theme-red fw-600">
                          Initial Assessments
                        </h5>
                        <p className="small text-muted mb-2">
                          Capture completion details for each initial
                          assessment.
                        </p>

                        {[
                          "RN Initial Assessment",
                          "Home Safety Inspection",
                          "Medication List Review",
                          "Dietary Restrictions",
                          "Fall Risk Assessment",
                          "Cognitive Status Evaluation",
                        ].map((item, idx) => (
                          <div
                            className="row gy-1 align-items-center mb-2"
                            key={idx}
                          >
                            <div className="col-md-5">
                              <label className="form-label mb-0">
                                {item}
                                {RequiredStar}
                              </label>
                            </div>
                            <div className="col-md-3">
                              <select
                                className="form-select form-select-sm"
                                name={`initialAssessmentStatus_${idx}`}
                                required
                              >
                                <option value="">Status</option>
                                <option value="Completed">Completed</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Not Started">Not Started</option>
                              </select>
                            </div>
                            <div className="col-md-3">
                              <input
                                type="date"
                                className="form-control form-control-sm"
                                name={`initialAssessmentDate_${idx}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    {activeTab === "ongoing-care" && (
                      <div className="tab-pane fade show active">
                        <h5 className="mb-2 fs-15 text-theme-red fw-600">
                          Ongoing Care Requirements
                        </h5>
                        <div className="row gy-2">
                          {[
                            "Monthly RN Supervision Visit",
                            "Quarterly Care Plan Review",
                            "Annual Reassessment",
                            "Patient Satisfaction Survey",
                          ].map((label, idx) => (
                            <div className="col-md-6" key={idx}>
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id={`ongoing-${idx}`}
                                  name="ongoingRequirements"
                                  value={label}
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor={`ongoing-${idx}`}
                                >
                                  {label}
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="card-footer bg-white d-flex justify-content-end gap-2 py-2 sticky-form-actions">
                  {activeTab !== "ongoing-care" ? (
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        const currentIndex = tabs.findIndex(
                          (t) => t.id === activeTab
                        );
                        setActiveTab(tabs[currentIndex + 1].id);
                      }}
                    >
                      <i className="ri-save-line"></i> Save & Next
                    </button>
                  ) : (
                    <button type="submit" className="btn btn-primary">
                      <i className="ri-save-line"></i> Save Patient
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
