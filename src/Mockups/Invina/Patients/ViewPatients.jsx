import { useState } from "react";
import { useNavigate } from "react-router-dom";

function DetailItem({ label, value, required }) {
  return (
    <p className="mb-1">
      <span className="fw-600 me-1">
        {label}
        {required && <span className="text-danger ms-1">*</span>}:
      </span>
      <span>{value || "-"}</span>
    </p>
  );
}

function DetailBoolean({ label, value }) {
  return <DetailItem label={label} value={value ? "Yes" : "No"} />;
}

function DetailList({ label, value }) {
  if (!value || value.length === 0) {
    return <DetailItem label={label} value="-" />;
  }
  return <DetailItem label={label} value={value.join(", ")} />;
}

export default function ViewPatients() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("patient-info");

  const patientData = {
    firstName: "James",
    middleName: "Robert",
    lastName: "Doe",
    dob: "08/12/1985",
    gender: "Male",
    ssn: "123-45-6789",
    primaryLanguage: "English",
    address1: "123 Main St",
    address2: "Apt 4B",
    apartmentNumber: "4B",
    city: "New York",
    state: "NY",
    zip: "10001",
    county: "Kings",
    contact1: "(123) 456-7890",
    contact2: "(987) 654-3210",
    phoneType: "Mobile",
    email: "james@example.com",
    preferredContactMethod: "Phone",
    consentText: true,
    consentEmail: true,
    primaryEmergencyName: "Anna Doe",
    primaryEmergencyRelation: "Wife",
    primaryEmergencyPhone: "(111) 222-3333",
    primaryEmergencyEmail: "anna@example.com",
    primaryEmergencyAddress: "123 Main St, New York, NY 10001",
    secondaryEmergencyName: "John Smith",
    secondaryEmergencyRelation: "Brother",
    secondaryEmergencyPhone: "(444) 555-6666",
    physicianName: "Dr. Brown",
    physicianPhone: "(777) 888-9999",
    physicianAddress: "456 Clinic Ave, New York, NY 10002",
    coverageType: "Medicaid",
    coverageStatus: "Active",
    medicaidHusky: true,
    chcpe: false,
    pcaWaiver: true,
    cfcServices: false,
    ltc: true,
    privatePay: false,
    accessagency: true,
    authStartDate: "01/01/2024",
    serviceNeeds: [
      "Personal Care Services (PCS) - Hands-on ADL assistance",
      "Companion Services - Supervision and socialization only",
      "Adult Family Living (AFL) - 24/7 live-in care",
    ],
    requiredDocs: {
      "Nonmedical Care Written Notice": "Signed",
      "Service Agreement / Contract": "Completed",
      "Person-Centered Care Plan": "Pending",
      "HIPAA Privacy Notice": "Signed",
      "Client Rights & Responsibilities": "Completed",
      "Emergency Contact Form": "Completed",
      "Physician Contact Information Verified": "Signed",
    },
    initialAssessments: [
      {
        name: "RN Initial Assessment",
        status: "Completed",
        date: "01/02/2024",
      },
      {
        name: "Home Safety Inspection",
        status: "Completed",
        date: "01/03/2024",
      },
      {
        name: "Medication List Review",
        status: "In Progress",
        date: "",
      },
      {
        name: "Dietary Restrictions",
        status: "Not Started",
        date: "",
      },
      {
        name: "Fall Risk Assessment",
        status: "Completed",
        date: "01/05/2024",
      },
      {
        name: "Cognitive Status Evaluation",
        status: "In Progress",
        date: "",
      },
    ],
    ongoingRequirements: [
      "Monthly RN Supervision Visit",
      "Quarterly Care Plan Review",
      "Annual Reassessment",
    ],
  };

  const tabs = [
    { id: "patient-info", label: "Patient Info" },
    { id: "emergency-physician", label: "Emergency & Physician Contact" },
    { id: "insurance-eligibility", label: "Insurance & Eligibility Detail" },
    { id: "service-needs", label: "Service Needs Assessment" },
    { id: "required-docs", label: "Required Document" },
    { id: "initial-assessments", label: "Initial Assessment" },
    { id: "ongoing-care", label: "Ongoing Care Requirement" },
  ];

  const RequiredStar = <span className="text-danger ms-1">*</span>;

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="d-flex justify-content-between align-items-center my-3">
            <h4 className="mb-0 fw-600">View Patient</h4>
            <button
              type="button"
              className="btn btn-sm btn-danger btn-danger-new btn-padding text-white"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
          </div>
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
                          <DetailItem
                            label="First Name"
                            value={patientData.firstName}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Middle Name"
                            value={patientData.middleName}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Last Name"
                            value={patientData.lastName}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label={`DOB`}
                            value={patientData.dob}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label={`Gender`}
                            value={patientData.gender}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Social Security"
                            value={patientData.ssn}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Primary Language"
                            value={patientData.primaryLanguage}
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
                          <DetailItem
                            label={`Address`}
                            value={patientData.address1}
                          />
                        </div>
                        <div className="col-md-6">
                          <DetailItem
                            label="Address 2"
                            value={patientData.address2}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Apartment Number"
                            value={patientData.apartmentNumber}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label={`City`}
                            value={patientData.city}
                          />
                        </div>
                        <div className="col-md-2">
                          <DetailItem
                            label={`State`}
                            value={patientData.state}
                          />
                        </div>
                        <div className="col-md-2">
                          <DetailItem
                            label={`Zip`}
                            value={patientData.zip}
                          />
                        </div>
                        <div className="col-md-3">
                          <DetailItem
                            label="County"
                            value={patientData.county}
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
                          <DetailItem
                            label={`Contact Number 1`}
                            value={patientData.contact1}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Contact Number 2"
                            value={patientData.contact2}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label={`Phone Type (Mobile/Home)`}
                            value={patientData.phoneType}
                          />
                        </div>
                        <div className="col-md-6">
                          <DetailItem
                            label={`Email`}
                            value={patientData.email}
                          />
                        </div>
                        <div className="col-md-6">
                          <DetailItem
                            label={`Preferred Method of Contact`}
                            value={patientData.preferredContactMethod}
                          />
                        </div>
                        <div className="col-md-4 mt-3">
                          <DetailBoolean
                            label={`Consent to Receive Text Messages`}
                            value={patientData.consentText}
                          />
                        </div>
                        <div className="col-md-4 mt-3">
                          <DetailBoolean
                            label={`Consent To Receive Emails`}
                            value={patientData.consentEmail}
                          />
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
                          <DetailItem
                            label={`Full Name`}
                            value={patientData.primaryEmergencyName}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label={`Relationship to Patient`}
                            value={patientData.primaryEmergencyRelation}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label={`Phone Number`}
                            value={patientData.primaryEmergencyPhone}
                          />
                        </div>
                        <div className="col-md-6">
                          <DetailItem
                            label="Email"
                            value={patientData.primaryEmergencyEmail}
                          />
                        </div>
                        <div className="col-md-6">
                          <DetailItem
                            label="Address"
                            value={patientData.primaryEmergencyAddress}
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
                          <DetailItem
                            label="Full Name"
                            value={patientData.secondaryEmergencyName}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Relationship to Patient"
                            value={patientData.secondaryEmergencyRelation}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Phone Number"
                            value={patientData.secondaryEmergencyPhone}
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
                          <DetailItem
                            label={`Physician Name`}
                            value={patientData.physicianName}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label={`Physician Phone Number`}
                            value={patientData.physicianPhone}
                          />
                        </div>
                        <div className="col-md-4">
                          <DetailItem
                            label="Physician Address"
                            value={patientData.physicianAddress}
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
                        <DetailItem
                          label={`Coverage Type`}
                          value={patientData.coverageType}
                        />
                      </div>
                      <div className="col-md-3">
                        <DetailItem
                          label={`Status`}
                          value={patientData.coverageStatus}
                        />
                      </div>
                    </div>
                    <div className="row gy-2 mb-3">
                      <div className="col-md-3">
                        <DetailBoolean
                          label="Medicaid/HUSKY"
                          value={patientData.medicaidHusky}
                        />
                      </div>
                      <div className="col-md-3">
                        <DetailBoolean
                          label="CHCPE"
                          value={patientData.chcpe}
                        />
                      </div>
                      <div className="col-md-3">
                        <DetailBoolean
                          label="PCA Waiver"
                          value={patientData.pcaWaiver}
                        />
                      </div>
                      <div className="col-md-3">
                        <DetailBoolean
                          label="CFC Services"
                          value={patientData.cfcServices}
                        />
                      </div>
                      <div className="col-md-3">
                        <DetailBoolean
                          label="Long-Term Care"
                          value={patientData.ltc}
                        />
                      </div>
                      <div className="col-md-3">
                        <DetailBoolean
                          label="Private Pay"
                          value={patientData.privatePay}
                        />
                      </div>
                      <div className="col-md-3">
                        <DetailBoolean
                          label="Access Agency"
                          value={patientData.accessagency}
                        />
                      </div>
                    </div>
                    <div className="row gy-2">
                      <div className="col-md-4">
                        <DetailItem
                          label="Authorization/Start Date (if applicable)"
                          value={patientData.authStartDate}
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
                    <DetailList
                      label="Service Needs"
                      value={patientData.serviceNeeds}
                    />
                    <div className="row gy-2 mt-3">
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
                          <DetailBoolean
                            label={label}
                            value={patientData.serviceNeeds?.includes(label)}
                          />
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
                      Status for each required document (Signed / Completed /
                      Pending).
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
                        <div className="col-md-6">
                          <DetailItem label={doc} value="" />
                        </div>
                        <div className="col-md-3">
                          <DetailItem
                            label="Status"
                            value={patientData.requiredDocs?.[doc]}
                          />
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
                      Completion details for each initial assessment.
                    </p>

                    {[
                      "RN Initial Assessment",
                      "Home Safety Inspection",
                      "Medication List Review",
                      "Dietary Restrictions",
                      "Fall Risk Assessment",
                      "Cognitive Status Evaluation",
                    ].map((item, idx) => {
                      const a = patientData.initialAssessments?.[idx] || {};
                      return (
                        <div
                          className="row gy-1 align-items-center mb-2"
                          key={idx}
                        >
                          <div className="col-md-5">
                            <DetailItem
                              label={`${item}`}
                              value=""
                            />
                          </div>
                          <div className="col-md-3">
                            <DetailItem
                              label="Status"
                              value={a.status || "-"}
                            />
                          </div>
                          <div className="col-md-3">
                            <DetailItem label="Date" value={a.date || "-"} />
                          </div>
                        </div>
                      );
                    })}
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
                          <DetailBoolean
                            label={label}
                            value={patientData.ongoingRequirements?.includes(
                              label
                            )}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
