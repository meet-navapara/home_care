import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ViewReferralsForm() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("referral");
  const [clinicalTab, setClinicalTab] = useState("mdVisits");
  const Required = <span className="text-danger">*</span>;

  const tabs = [
    { id: "referral", label: "Referral" },
    { id: "contacts", label: "Contacts" },
    { id: "addresses", label: "Addresses" },
    { id: "services", label: "Services" },
    { id: "environment", label: "Patient Environment & Preferences" },
    { id: "providers", label: "Providers" },
    { id: "clinical", label: "Clinical" },
    { id: "soc", label: "SOC" },
    { id: "documents", label: "Documents" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleSaveNext = (nextTabId) => {
    if (nextTabId) setActiveTab(nextTabId);
  };

  const referral = {
    referralType: "John Doe",
    client: "John Doe",
    formerPatient: "Yes",
    referralSource: "Web",
    campaign: "Summer Campaign",
    marketer: "Marketer A",
    defaultReferRate: "N/A",
    intakePerson: "Intake A",
    internalDivision: "ALF-Adult",
    nameOfCCO: "Robert",
    nameReferralContact: "James",
    title: "Lorem ipsum",
    name: "James",
    phone: "(123) 865-7800",
  };

  const contacts = [
    {
      title: "Contact One",
      role: "Friend",
      firstName: "John",
      lastName: "Doe",
      company: "Wellbound",
      relationship: "Brother",
      primaryLanguage: "English",
      primaryContact: "N/A",
      emergencyContact: "N/A",
      receivesTexts: "N/A",
      homePhone: "(425) - 525 6363",
      mobile: "(555) 123-4567",
      otherPhone: "(555) 123-4567",
      email: "robert@example.com",
      preferredContactMethod: "N/A",
      address: "1234 Elm Street Springfield, IL 62704",
      address2: "1234 Elm Street Springfield, IL 62704",
    },
    {
      title: "Contact Two",
      role: "Friend",
      firstName: "John",
      lastName: "Doe",
      company: "Wellbound",
      relationship: "Brother",
      primaryLanguage: "English",
      primaryContact: "N/A",
      emergencyContact: "N/A",
      receivesTexts: "N/A",
      homePhone: "(425) - 525 6363",
      mobile: "(555) 123-4567",
      otherPhone: "(555) 123-4567",
      email: "robert@example.com",
      preferredContactMethod: "N/A",
      address: "1234 Elm Street Springfield, IL 62704",
      address2: "1234 Elm Street Springfield, IL 62704",
    },
    {
      title: "Contact Three",
      role: "Friend",
      firstName: "John",
      lastName: "Doe",
      company: "Wellbound",
      relationship: "Brother",
      primaryLanguage: "English",
      primaryContact: "N/A",
      emergencyContact: "N/A",
      receivesTexts: "N/A",
      homePhone: "(425) - 525 6363",
      mobile: "(555) 123-4567",
      otherPhone: "(555) 123-4567",
      email: "robert@example.com",
      preferredContactMethod: "N/A",
      address: "1234 Elm Street Springfield, IL 62704",
      address2: "1234 Elm Street Springfield, IL 62704",
    },
  ];

  const addresses = [
    {
      title: "Address One",
      type: "Service",
      locationName: "New York, NY",
      address1: "1234 Elm Street Springfield, IL 62704",
      address2: "1234 Elm Street Springfield, IL 62704",
    },
    {
      title: "Address Two",
      type: "Service",
      locationName: "New York, NY",
      address1: "1234 Elm Street Springfield, IL 62704",
      address2: "1234 Elm Street Springfield, IL 62704",
    },
    {
      title: "Address Three",
      type: "Service",
      locationName: "New York, NY",
      address1: "1234 Elm Street Springfield, IL 62704",
      address2: "1234 Elm Street Springfield, IL 62704",
    },
  ];

  const servicesList = [
    {
      name: "Speech",
      interested: "Yes",
      preferredSchedule: "7 Days",
      currentlyReceiving: "Yes",
      byWhom: "Support Solutions",
      authorizingAgency: "AmeriCARE",
      staffingAgency: "Revvhab",
      agencyType: "Wellness Group",
      location: "Home",
      willingToSwitch: "Yes",
    },
    {
      name: "PT",
      interested: "Yes",
      preferredSchedule: "7 Days",
      currentlyReceiving: "Yes",
      byWhom: "Support Solutions",
      authorizingAgency: "AmeriCARE",
      staffingAgency: "Revvhab",
      agencyType: "Wellness Group",
      location: "School",
      willingToSwitch: "Yes",
    },
  ];

  const environmentInfo = {
    smoking: "No",
    pets: "No",
    mobilityType: "Service",
    mobilityDevices: "Can",
    preferredLanguage: "Summer English",
    preferredGender: "Marketer Male",
  };

  const providerInfo = {
    medicaid: "KBYL345",
    medicare: "KBYL345",
    privateInsurance: {
      insurerName: "UMR",
      number: "12345",
      policyName: "Health",
      holder: "John Smith",
      types: [
        { type: "Medicaid", managed: "Yes" },
        { type: "Medicare", managed: "Yes" },
        { type: "Private 2", managed: "Yes" },
        { type: "Private1", managed: "Yes" },
      ],
      noInsuranceReason:
        "Lorem ipsum, dolor sit amet consectetur adipiscing elit.",
    },
  };

  const socData = {
    locationOfServices: "UMR",
    services: "NY",
    frequency: "2 Time/Week",
    internalDivision: "ALF",
    socDate: "1/15/2025",
    therapists: new Array(5).fill({
      name: "John Smith",
      contact: "718-980-0000",
      reason: "Has Availability for another case",
    }),
    details: {
      nurse: "Jane Williams - Evening shift",
      aba: "Applied Behavior Analysis - 3 sessions/week",
      skilledNursing: "Wound Care - 2 visits/week",
    },
    postSoc: {
      opened: "Yes",
      notes: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.",
    },
  };

  const documentInfo = {
    document: "Life Plan",
    notes: "Lorem ipsum dolor sit amet consectetur.",
    attachment: true,
  };

  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center my-3">
              <h4 className="fw-600 mb-0">View Referral</h4>
              <button
                type="button"
                className="btn btn-sm btn-danger btn-danger-new"
                onClick={() => navigate(-1)}
              >
                ← Back to Referrals List
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="card shadow-sm border-0">
                <ul className="nav nav-tabs px-3 pt-3">
                  {tabs.map((t) => (
                    <li className="nav-item" key={t.id}>
                      <button
                        type="button"
                        className={
                          " px-3 py-2 rounded-top border-bottom text-nowrap " +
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
                <div className="card-body">
                  {activeTab === "referral" && (
                    <div>
                      <h5 className="text-theme-red fw-600 mb-3">Referral</h5>
                      <div className="row g-0 bg-white">
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Referral Type :</strong>
                            <span className="ms-2">
                              {referral.referralType}
                            </span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Client:</strong>
                            <span className="ms-2">{referral.client}</span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Former Patient:</strong>
                            <span className="ms-2">
                              {referral.formerPatient}
                            </span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Referral Source:</strong>
                            <span className="ms-2">
                              {referral.referralSource}
                            </span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Campaign:</strong>
                            <span className="ms-2">{referral.campaign}</span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Marketer:</strong>
                            <span className="ms-2">{referral.marketer}</span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Default Refer Rate:</strong>
                            <span className="ms-2">
                              {referral.defaultReferRate}
                            </span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Intake Person:</strong>
                            <span className="ms-2">
                              {referral.intakePerson}
                            </span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Internal Division:</strong>
                            <span className="ms-2">
                              {referral.internalDivision}
                            </span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Name of CCO:</strong>
                            <span className="ms-2">{referral.nameOfCCO}</span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Name Referral Contact:</strong>
                            <span className="ms-2">
                              {referral.nameReferralContact}
                            </span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Title:</strong>
                            <span className="ms-2">{referral.title}</span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2 ">
                          <div>
                            <strong>Name:</strong>
                            <span className="ms-2">{referral.name}</span>
                          </div>
                        </div>
                        <div className="col-md-3 p-2">
                          <div>
                            <strong>Phone:</strong>
                            <span className="ms-2">{referral.phone}</span>
                          </div>
                        </div>
                        <div className="col-md-6 p-2"></div>
                      </div>
                    </div>
                  )}
                  {activeTab === "contacts" && (
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h5 className="text-theme-red fw-600 mb-0">Contacts</h5>
                      </div>
                      <div>
                        {contacts.map((c, idx) => (
                          <div key={idx} className="mb-3">
                            <div
                              style={{
                                background: "#f2effa",
                                padding: "10px 12px",
                              }}
                            >
                              <strong style={{ color: "#4b2f78" }}>
                                {c.title}
                              </strong>
                            </div>
                            <div
                              style={{
                                padding: "12px 8px",
                                borderBottom: "1px solid #eee",
                              }}
                            >
                              <div className="row">
                                <div className="col-md-2">
                                  <strong>Role :</strong>{" "}
                                  <span className="ms-1">{c.role}</span>
                                </div>
                                <div className="col-md-2">
                                  <strong>First Name :</strong>{" "}
                                  <span className="ms-1">{c.firstName}</span>
                                </div>
                                <div className="col-md-2">
                                  <strong>Last Name :</strong>{" "}
                                  <span className="ms-1">{c.lastName}</span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Company :</strong>{" "}
                                  <span className="ms-1">{c.company}</span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Relationship to Patient :</strong>{" "}
                                  <span className="ms-1">{c.relationship}</span>
                                </div>
                              </div>
                            </div>
                            <div
                              style={{
                                padding: "12px 8px",
                                borderBottom: "1px solid #eee",
                              }}
                            >
                              <div className="row">
                                <div className="col-md-3">
                                  <strong>Primary Contact:</strong>{" "}
                                  <span className="ms-1">
                                    {c.primaryContact}
                                  </span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Emergency Contact:</strong>{" "}
                                  <span className="ms-1">
                                    {c.emergencyContact}
                                  </span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Receives Texts:</strong>{" "}
                                  <span className="ms-1">
                                    {c.receivesTexts}
                                  </span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Home Phone:</strong>{" "}
                                  <span className="ms-1">{c.homePhone}</span>
                                </div>
                              </div>
                            </div>
                            <div
                              style={{
                                padding: "12px 8px",
                                borderBottom: "1px solid #eee",
                              }}
                            >
                              <div className="row">
                                <div className="col-md-3">
                                  <strong>Mobile Number:</strong>{" "}
                                  <span className="ms-1">{c.mobile}</span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Other Phone:</strong>{" "}
                                  <span className="ms-1">{c.otherPhone}</span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Email:</strong>{" "}
                                  <span className="ms-1">{c.email}</span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Preferred Contact Method :</strong>{" "}
                                  <span className="ms-1">
                                    {c.preferredContactMethod}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div style={{ padding: "12px 8px" }}>
                              <div className="row">
                                <div className="col-md-6">
                                  <strong>Address:</strong>{" "}
                                  <span className="ms-1">{c.address}</span>
                                </div>
                                <div className="col-md-6">
                                  <strong>Address2:</strong>{" "}
                                  <span className="ms-1">{c.address2}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                    </div>
                  )}
                  {activeTab === "addresses" && (
                    <div>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h5 className="text-theme-red fw-600 mb-0">
                          Addresses
                        </h5>
                      
                      </div>
                      <div>
                        {addresses.map((a, idx) => (
                          <div key={idx} className="mb-3"> 
                            <div
                              style={{
                                background: "#f2effa",
                                padding: "10px 12px",
                              }}
                            >
                              <strong
                                style={{ color: "#4b2f78", fontSize: 16 }}
                              >
                                {a.title}
                              </strong>
                            </div>
                            <div
                              style={{
                                padding: "12px 8px",
                                borderBottom: "1px solid #eee",
                              }}
                            >
                              <div className="row align-items-center">
                                <div className="col-md-2">
                                  <strong>Type:</strong>{" "}
                                  <span className="ms-1">{a.type}</span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Location Name:</strong>
                                  <span className="ms-1">{a.locationName}</span>
                                </div>
                                <div className="col-md-3">
                                  <strong>Address 1:</strong>
                                  <span className="ms-1">{a.address1}</span>
                                </div>
                                <div className="col-md-4">
                                  <strong>Address 2:</strong>
                                  <span className="ms-1">{a.address2}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {activeTab === "services" && (
                    <div>
                      <h5 className="text-theme-red fw-600 mb-3">
                        Services We Provide
                      </h5>
                      <div className="table-responsive mb-4">
                        <table className="table table-bordered align-middle small">
                          <thead className="table-light">
                            <tr>
                              <th>Name of Service</th>
                              <th>Interested?</th>
                              <th>Preferred Schedule</th>
                              <th>Currently Receiving</th>
                              <th>By Whom (Agency)</th>
                              <th>Name of Agency</th>
                              <th>Name of Staffing Agency</th>
                              <th>Agency Type</th>
                              <th>Location</th>
                              <th>Willing to Switch</th>
                            </tr>
                          </thead>
                          <tbody>
                            {servicesList.map((s) => (
                              <tr key={s.name}>
                                <td>{s.name}</td>
                                <td className="text-center">{s.interested}</td>
                                <td>{s.preferredSchedule}</td>
                                <td className="text-center">
                                  {s.currentlyReceiving}
                                </td>
                                <td>{s.byWhom}</td>
                                <td>{s.authorizingAgency}</td>
                                <td>{s.staffingAgency}</td>
                                <td>{s.agencyType}</td>
                                <td>{s.location}</td>
                                <td className="text-center">
                                  {s.willingToSwitch}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div
                        style={{
                          background: "#f2effa",
                          padding: "10px 12px",
                          marginBottom: 8,
                        }}
                      >
                        <strong style={{ color: "#4b2f78" }}>
                          Skilled Nursing Level of Care
                        </strong>
                      </div>
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <strong>Wound care:</strong>{" "}
                          <span className="ms-1">Yes</span>
                        </div>
                        <div className="col-md-6">
                          <strong>Injection:</strong>{" "}
                          <span className="ms-1">
                            Insulin / Psychiatric / Blood thinner / Ozempic
                          </span>
                        </div>
                      </div>
                      <div
                        style={{
                          background: "#f2effa",
                          padding: "10px 12px",
                          marginBottom: 8,
                        }}
                      >
                        <strong style={{ color: "#4b2f78" }}>
                          Are you presently receiving the following which we
                          don’t provide
                        </strong>
                      </div>
                      <div className="row mb-3">
                        <div className="col-md-3">
                          <strong>Community Habilitation:</strong>{" "}
                          <span className="ms-1">Yes</span>
                        </div>
                        <div className="col-md-3">
                          <strong>Respite:</strong>{" "}
                          <span className="ms-1">Yes</span>
                        </div>
                        <div className="col-md-3">
                          <strong>CDPAP:</strong>{" "}
                          <span className="ms-1">No</span>
                        </div>
                        <div className="col-md-3">
                          <strong>NO Fault:</strong>{" "}
                          <span className="ms-1"></span>
                        </div>
                        <div className="col-md-3">
                          <strong>Active with Another:</strong>{" "}
                          <span className="ms-1">Yes</span>
                        </div>
                        <div className="col-md-3">
                          <strong>NO Fault:</strong>{" "}
                          <span className="ms-1"></span>
                        </div>
                        <div className="col-md-3">
                          <strong>Active with Another CHHA:</strong>{" "}
                          <span className="ms-1">Yes</span>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeTab === "environment" && (
                    <div>
                      <h5 className="text-theme-red fw-600 mb-3">
                        Patient Environment & Preferences
                      </h5>
                      <div className="row py-2">
                        <div className="col-md-3">
                          <strong>Smoking:</strong>{" "}
                          <span className="ms-1">
                            {environmentInfo.smoking}
                          </span>
                        </div>
                        <div className="col-md-3">
                          <strong>Pets:</strong>{" "}
                          <span className="ms-1">{environmentInfo.pets}</span>
                        </div>
                        <div className="col-md-3">
                          <strong>Patient Mobility Type:</strong>{" "}
                          <span className="ms-1">
                            {environmentInfo.mobilityType}
                          </span>
                        </div>
                        <div className="col-md-3">
                          <strong>Mobility Devices:</strong>{" "}
                          <span className="ms-1">
                            {environmentInfo.mobilityDevices}
                          </span>
                        </div>
                      </div>
                      <div className="row py-2">
                        <div className="col-md-6">
                          <strong>Preferred Caregiver Language:</strong>{" "}
                          <span className="ms-1">
                            {environmentInfo.preferredLanguage}
                          </span>
                        </div>
                        <div className="col-md-6">
                          <strong>Preferred Caregiver Gender:</strong>{" "}
                          <span className="ms-1">
                            {environmentInfo.preferredGender}
                          </span>
                        </div>
                      </div>
                      
                    </div>
                  )}
                  {activeTab === "providers" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-8">
                          <div>
                            <span className="font-semibold">Medicaid:</span>
                            <span className="ml-2">
                              {providerInfo.medicaid}
                            </span>
                          </div>
                          <div>
                            <span className="font-semibold">Medicare:</span>
                            <span className="ml-2">
                              {providerInfo.medicare}
                            </span>
                          </div>
                        </div>
                        <div />
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold">
                          Private Insurance
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                        <div>
                          <span className="font-semibold">
                            Name of Insurer:
                          </span>
                          <span className="ml-2">
                            {providerInfo.privateInsurance.insurerName}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold">Number:</span>
                          <span className="ml-2">
                            {providerInfo.privateInsurance.number}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold">Name of Policy:</span>
                          <span className="ml-2">
                            {providerInfo.privateInsurance.policyName}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold">Holder:</span>
                          <span className="ml-2">
                            {providerInfo.privateInsurance.holder}
                          </span>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="min-w-full text-sm">
                          <thead>
                            <tr className="bg-gray-100">
                              <th className="text-left px-4 py-2 font-semibold">
                                Type
                              </th>
                              <th className="text-left px-4 py-2 font-semibold">
                                Managed
                              </th>
                              <th className="px-4 py-2" />
                            </tr>
                          </thead>
                          <tbody>
                            {providerInfo.privateInsurance.types.map((t, i) => (
                              <tr
                                key={i}
                                className={i % 2 === 0 ? "" : "bg-white"}
                              >
                                <td className="px-4 py-1">{t.type}</td>
                                <td className="px-4 py-1">{t.managed}</td>
                                <td className="px-4 py-1 text-right"></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      <div className="pt-2">
                        <div className="text-sm">
                          <span className="font-semibold">No Insurance</span>
                        </div>
                        <div className="mt-2 text-sm">
                          <span className="font-semibold">Reason:</span>
                          <span className="ml-2">
                            {providerInfo.privateInsurance.noInsuranceReason}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeTab === "clinical" && (
                    <div className="flex gap-6">
                      <div className="w-48">
                        <div className="flex flex-col text-sm font-semibold">
                          {[
                            { key: "mdVisits", label: "MD Visits" },
                            { key: "physicians", label: "Physicians" },
                            { key: "mdOrder", label: "MD Order" },
                            { key: "faceToFace", label: "Face to Face" },
                          ].map((item) => (
                            <button
                              key={item.key}
                              onClick={() => setClinicalTab(item.key)}
                              className={`px-3 py-2 text-left border-b ${
                                clinicalTab === item.key
                                  ? "bg-purple-900 text-white"
                                  : "bg-gray-100 text-black"
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex-1 space-y-6 text-sm">
                        {clinicalTab === "mdVisits" && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div>
                                <span className="font-semibold">
                                  Need Visit?
                                </span>
                                : Yes
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Do you have one scheduled
                                </span>
                                : Yes
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Do you have a dr? Should we provide
                                </span>
                                : Yes
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Can we schedule it for you
                                </span>
                                : Yes
                              </div>
                            </div>
                            <div>
                              <span className="font-semibold">Notes:</span>{" "}
                              Lorem ipsum dolor sit amet consectetur adipisicing
                              elit.
                            </div>
                          </div>
                        )}
                        {clinicalTab === "physicians" && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div>
                                <span className="font-semibold">Name:</span>{" "}
                                Robert
                              </div>
                              <div>
                                <span className="font-semibold">Address:</span>{" "}
                                371 7th Ave, New York, NY 10001
                              </div>
                              <div>
                                <span className="font-semibold">Phone:</span>{" "}
                                (555) 123-4567
                              </div>
                              <div>
                                <span className="font-semibold">Fax:</span>{" "}
                                (555) 987-6543
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div>
                                <span className="font-semibold">Email:</span>{" "}
                                robert@example.com
                              </div>
                              <div>
                                <span className="font-semibold">NPI:</span>{" "}
                                Lorem ipsum dolor sit amet.
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Opra Approved:
                                </span>{" "}
                                Yes
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Picos Enrolled:
                                </span>{" "}
                                Yes
                              </div>
                            </div>
                            <div>
                              <span className="font-semibold">
                                Reason for this doctor:
                              </span>
                              Lorem ipsum dolor, sit amet consectetur
                              adipisicing elit.
                            </div>
                          </div>
                        )}
                        {clinicalTab === "mdOrder" && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div>
                                <span className="font-semibold">
                                  Date of Order:
                                </span>{" "}
                                10/15/2024
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Attachment:
                                </span>{" "}
                                
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Services Ordered:
                                </span>{" "}
                                OT
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Select Doctor:
                                </span>{" "}
                                Doctor one
                              </div>
                            </div>

                            <div>
                              <span className="font-semibold">Is Primary:</span>{" "}
                              Yes
                            </div>
                          </div>
                        )}
                        {clinicalTab === "faceToFace" && (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div>
                                <span className="font-semibold">
                                  Date of Visit:
                                </span>{" "}
                                10/15/2024
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Select Doctor:
                                </span>{" "}
                                OT
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Attachment:
                                </span>{" "}
                                
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Homebound Status:
                                </span>{" "}
                                Yes
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div>
                                <span className="font-semibold">
                                  Diagnosis Listed:
                                </span>{" "}
                                Yes
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Medication Listed:
                                </span>{" "}
                                Yes
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Medical Necessity Statement:
                                </span>{" "}
                                Yes
                              </div>
                              <div>
                                <span className="font-semibold">
                                  Services Ordered:
                                </span>{" "}
                                HHA
                              </div>
                            </div>
                            <div>
                              <span className="font-semibold">
                                Reason Patient Can’t Do Service:
                              </span>
                              Lorem ipsum dolor sit amet consectetur adipisicing
                              elit.
                            </div>

                            <div>
                              <span className="font-semibold">Reason:</span>
                              Lorem ipsum dolor sit amet consectetur adipisicing
                              elit.
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  {activeTab === "soc" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <span className="font-semibold">
                            Location of Services:
                          </span>
                          <span className="ml-2">
                            {socData.locationOfServices}
                          </span>
                        </div>
                        <div>
                          <span className="font-semibold">Services:</span>
                          <span className="ml-2">{socData.services}</span>
                        </div>
                        <div>
                          <span className="font-semibold">Frequency:</span>
                          <span className="ml-2">{socData.frequency}</span>
                        </div>
                        <div>
                          <span className="font-semibold">
                            Internal Division:
                          </span>
                          <span className="ml-2">
                            {socData.internalDivision}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div>
                          <span className="font-semibold">SOC Date:</span>
                          <span className="ml-2">{socData.socDate}</span>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">
                          Available Therapists
                        </h3>
                        <div className="overflow-x-auto">
                          <table className="min-w-full text-sm">
                            <thead>
                              <tr className="bg-gray-100">
                                <th className="text-left px-4 py-2 font-semibold">
                                  Therapist Name
                                </th>
                                <th className="text-left px-4 py-2 font-semibold">
                                  Contact Information
                                </th>
                                <th className="text-left px-4 py-2 font-semibold">
                                  Reason Selected
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {socData.therapists.map((t, i) => (
                                <tr
                                  key={i}
                                  className={i % 2 === 0 ? "" : "bg-white"}
                                >
                                  <td className="px-4 py-2">{t.name}</td>
                                  <td className="px-4 py-2">{t.contact}</td>
                                  <td className="px-4 py-2">{t.reason}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-semibold">Nurse:</span>
                            <span className="ml-2">
                              {socData.details.nurse}
                            </span>
                          </div>
                          <div>
                            <span className="font-semibold">ABA:</span>
                            <span className="ml-2">{socData.details.aba}</span>
                          </div>
                          <div>
                            <span className="font-semibold">
                              Skilled Nursing:
                            </span>
                            <span className="ml-2">
                              {socData.details.skilledNursing}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-2">
                          Post SOC Follow Up
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="font-semibold">
                              Was case successfully opened post SOC:
                            </span>
                            <span className="ml-2">
                              {socData.postSoc.opened}
                            </span>
                          </div>
                          <div>
                            <span className="font-semibold">Notes:</span>
                            <span className="ml-2">
                              {socData.postSoc.notes}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  {activeTab === "documents" && (
                    <div className="space-y-4">
                      <h5 className="text-theme-red fw-600 mb-3">Documents</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                        <div>
                          <span className="font-semibold">
                            Select Document:
                          </span>
                          <span className="ml-2">{documentInfo.document}</span>
                        </div>
                        <div>
                          <span className="font-semibold">Optional Notes:</span>
                          <span className="ml-2">{documentInfo.notes}</span>
                        </div>
                        <div>
                          <span className="font-semibold">Attachment:</span>
                          <span className="ml-2">
                            {documentInfo.attachment ? "" : "None"}
                          </span>
                        </div>
                      </div>
                    </div>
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
