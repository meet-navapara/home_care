import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function AddReferralsForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("referral");
  const Required = <span className="text-danger">*</span>;

  const tabs = [
    { id: "referral", label: "Referral" },
    { id: "general", label: "General Demographics" },
    { id: "contacts", label: "Contacts" },
    { id: "addresses", label: "Addresses" },
    { id: "services", label: "Services" },
    { id: "environment", label: "Patient Environment & Preferences" },
    { id: "providers", label: "Providers" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const handleSaveNext = (nextTabId) => {
    if (nextTabId) setActiveTab(nextTabId);
  };

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid">
          <div className="d-flex justify-content-between align-items-center my-3">
            <h4 className="fw-600 mb-0">
              {location.pathname ===
              "/mockups/admin/patients-intake-portal/referrals/edit"
                ? "Edit Referral"
                : "Add Referral"}
            </h4>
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
                    <div className="row g-3">
                      <div className="col-md-3">
                        <label className="form-label">
                          Referral Type {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Type</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Referral Source {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Source</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Campaign</label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Campaign</option>
                        </select>
                      </div>

                      <div className="col-md-3">
                        <label className="form-label">
                          Marketer {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Marketer</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Intake Person {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Intake Person</option>
                        </select>
                      </div>

                      <div className="col-md-3">
                        <label className="form-label">
                          Internal Division {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Division</option>
                        </select>
                      </div>
                    </div>
                    <div className="text-end mt-4">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleSaveNext("general")}
                      >
                        <i className="ri-save-line"></i> Save & Next
                      </button>
                    </div>
                  </div>
                )}
                {activeTab === "general" && (
                  <div>
                    <h5 className="text-theme-red fw-600 mb-3">
                      General Demographics
                    </h5>

                    <div className="row g-3">
                      <div className="col-md-3">
                        <label className="form-label">First Name</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Middle Name</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Last Name</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Residential Situation {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Situation</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">DOB {Required}</label>
                        <input
                          type="date"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Gender {Required}</label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Gender</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Phone {Required}</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">SSN (Optional)</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Primary Language {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Secondary Language</label>
                        <select className="form-select form-select-sm">
                          <option value="">Select</option>
                        </select>
                      </div>
                    </div>
                    <div className="text-end mt-4">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleSaveNext("contacts")}
                      >
                        <i className="ri-save-line"></i> Save & Next
                      </button>
                    </div>
                  </div>
                )}
                {activeTab === "contacts" && (
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="text-theme-red fw-600 mb-0">Contacts</h5>
                      <button type="button" className="btn btn-sm btn-primary">
                        + Add New Contact
                      </button>
                    </div>
                    <div className="row g-3">
                      <div className="col-md-3">
                        <label className="form-label">Role {Required}</label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Role</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">First Name</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Last Name</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Company</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Relationship to Patient {Required}
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Primary Language {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Home Phone {Required}
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Mobile Number</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>

                      <div className="col-md-3">
                        <label className="form-label">Other Phone</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Email {Required}</label>
                        <input
                          type="email"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Preferred Contact Method {Required}
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Address {Required}</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Address 2</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-12">
                        <div className="d-flex gap-4 mt-2">
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id="primaryContact"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="primaryContact"
                            >
                              Primary Contact
                            </label>
                          </div>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id="emergencyContact"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="emergencyContact"
                            >
                              Emergency Contact
                            </label>
                          </div>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id="receivesTexts"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="receivesTexts"
                            >
                              Receives Texts
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-end mt-4">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleSaveNext("addresses")}
                      >
                        <i className="ri-save-line"></i> Save & Next
                      </button>
                    </div>
                  </div>
                )}
                {activeTab === "addresses" && (
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h5 className="text-theme-red fw-600 mb-0">Addresses</h5>
                      <button type="button" className="btn btn-sm btn-primary">
                        + Add New Address
                      </button>
                    </div>
                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label">Type {Required}</label>
                        <select className="form-select form-select-sm">
                          <option value="">Select Type</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Location Name</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Address 1</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">Address 2</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-12">
                        <div className="form-check mt-2">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            id="sameAsPrimary"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="sameAsPrimary"
                          >
                            Same as Primary Living Address
                          </label>
                        </div>
                      </div>
                    </div>
                    <div className="text-end mt-4">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleSaveNext("services")}
                      >
                        <i className="ri-save-line"></i> Save & Next
                      </button>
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
                            <th>Name of Authorizing Agency</th>
                            <th>Name of Staffing Agency</th>
                            <th>Agency Type</th>
                            <th>Location</th>
                            <th>Willing to Switch</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            "Speech",
                            "PT",
                            "OT",
                            "HHA – Peds Only",
                            "ABA – Peds Only",
                            "Skilled Nursing",
                          ].map((service) => (
                            <tr key={service}>
                              <td>{service}</td>
                              <td className="text-center">
                                <input type="checkbox" />
                              </td>
                              <td>
                                <select className="form-select form-select-sm">
                                  <option value="">Select</option>
                                </select>
                              </td>
                              <td className="text-center">
                                <input type="checkbox" />
                              </td>
                              <td>
                                <input
                                  type="text"
                                  className="form-control form-control-sm"
                                />
                              </td>
                              <td>
                                <input
                                  type="text"
                                  className="form-control form-control-sm"
                                />
                              </td>
                              <td>
                                <input
                                  type="text"
                                  className="form-control form-control-sm"
                                />
                              </td>
                              <td>
                                <select className="form-select form-select-sm">
                                  <option value="">Select</option>
                                </select>
                              </td>
                              <td>
                                <select className="form-select form-select-sm">
                                  <option value="">Select</option>
                                </select>
                              </td>
                              <td className="text-center">
                                <input type="checkbox" />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="p-3 mb-3" style={{ background: "#f7f3ff" }}>
                      <p className="mb-3 fw-600 small">
                        Are you presently receiving the following which we don’t
                        provide:
                      </p>
                      <div className="row g-3 small">
                        <div className="col-md-4">
                          <label className="form-label">
                            Community Habilitation {Required}
                          </label>
                          <select className="form-select form-select-sm">
                            <option value="">Select</option>
                          </select>
                        </div>
                        <div className="col-md-4">
                          <label className="form-label">
                            Respite {Required}
                          </label>
                          <select className="form-select form-select-sm">
                            <option value="">Select</option>
                          </select>
                        </div>
                        <div className="col-md-4">
                          <label className="form-label">CDPAP {Required}</label>
                          <select className="form-select form-select-sm">
                            <option value="">Select</option>
                          </select>
                        </div>
                      </div>
                      <div className="row g-3 mt-3">
                        <div className="col-md-6">
                          <div className="border border-dashed rounded p-3 text-center">
                            <div className="form-check mb-2">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                id="noFault"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="noFault"
                              >
                                No Fault
                              </label>
                            </div>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary"
                            >
                              ⬆ Choose Files
                            </button>
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="border border-dashed rounded p-3 text-center">
                            <div className="form-check mb-2">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                id="activeWithChha"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="activeWithChha"
                              >
                                Active with Another CHHA
                              </label>
                            </div>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary"
                            >
                              ⬆ Choose Files
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="text-end">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleSaveNext("environment")}
                      >
                        <i className="ri-save-line"></i> Save & Next
                      </button>
                    </div>
                  </div>
                )}
                {activeTab === "environment" && (
                  <div>
                    <h5 className="text-theme-red fw-600 mb-3">
                      Patient Environment & Preferences
                    </h5>
                    <div className="row g-3">
                      <div className="col-md-3">
                        <label className="form-label">Smoking</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">Pets</label>
                        <input
                          type="text"
                          className="form-control form-control-sm"
                        />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Patient Mobility Type {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select</option>
                        </select>
                      </div>
                      <div className="col-md-3">
                        <label className="form-label">
                          Mobility Devices {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">
                          Preferred Caregiver Language {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select</option>
                        </select>
                      </div>
                      <div className="col-md-4">
                        <label className="form-label">
                          Preferred Caregiver Gender {Required}
                        </label>
                        <select className="form-select form-select-sm">
                          <option value="">Select</option>
                        </select>
                      </div>
                    </div>
                    <div className="text-end mt-4">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleSaveNext("providers")}
                      >
                        <i className="ri-save-line"></i> Save & Next
                      </button>
                    </div>
                  </div>
                )}
                {activeTab === "providers" && (
                  <div>
                    <h5 className="text-theme-red fw-600 mb-3">Providers</h5>

                    <div className="d-flex flex-column gap-2 mb-4">
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="medicaid"
                        />
                        <label className="form-check-label" htmlFor="medicaid">
                          Medicaid
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="medicare"
                        />
                        <label className="form-check-label" htmlFor="medicare">
                          Medicare
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="privateIns"
                        />
                        <label
                          className="form-check-label"
                          htmlFor="privateIns"
                        >
                          Private Insurance
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          id="noIns"
                        />
                        <label className="form-check-label" htmlFor="noIns">
                          No Insurance
                        </label>
                      </div>
                    </div>
                    <div className="text-end">
                      <button type="submit" className="btn btn-primary">
                        <i className="ri-save-line"></i> Save
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
