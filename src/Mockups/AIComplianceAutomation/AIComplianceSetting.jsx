import { useEffect, useState, useRef } from "react";
import MultiSelect from "../../Utility/MultiSelect/MultiSelect";

const DOCUMENT_TYPES = [
  "I-9 Employment Eligibility Verification",
  "CPR Certification",
  "Nursing Licenses",
  "Malpractice Insurance",
  "Annual Health Assessments",
  "TB Screening",
  "Drug Screening",
  "Influenza Status (Flu Season)",
];

const EMPLOYMENT_TYPES = [
  { value: "HHA", label: "HHA" },
  { value: "PCA", label: "PCA" },
  { value: "PA", label: "PA" },
  { value: "RN", label: "RN" },
];

const varButtons = [
  { key: "{{caregiver_name}}", label: "Caregiver Name" },
  { key: "{{caregiver_code}}", label: "Caregiver Code" },
  { key: "{{patient_name}}", label: "Patient Name" },
  { key: "{{visit_date}}", label: "Visit Date" },
  { key: "{{scheduled_start}}", label: "Scheduled Start Time" },
  { key: "{{scheduled_end}}", label: "Scheduled End Time" },
  { key: "{{compliance_item}}", label: "Compliance Item" },
  { key: "{{due_date}}", label: "Due Date" },
];

export default function AIComplianceSetting() {
  const [selectedDoc, setSelectedDoc] = useState("");
  const [selectedEmploymentTypes, setSelectedEmploymentTypes] = useState([
    "HHA",
  ]);
  const [followUpEnabled, setFollowUpEnabled] = useState(false);
  const [escalationDays, setEscalationDays] = useState(7);
  const [selectedVars, setSelectedVars] = useState([]);
  const scriptTemplateRef = useRef(null);
  const [messageTemplate, setMessageTemplate] = useState("");

  const handleViewClick = (docType) => {
    setSelectedDoc(docType);
  };

  const handleEmploymentTypeChange = (selectedValues) => {
    console.log("Selected employment types:", selectedValues);
    setSelectedEmploymentTypes(selectedValues);
  };

  const insertVariableAtCursor = (variable) => {
    const textarea = scriptTemplateRef.current;
    if (textarea) {
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const textBefore = messageTemplate.substring(0, start);
      const textAfter = messageTemplate.substring(end);
      const newText = textBefore + variable + textAfter;
      setMessageTemplate(newText);
      textarea.focus();
      const newCursorPos = start + variable.length;
      setTimeout(() => {
        textarea.setSelectionRange(newCursorPos, newCursorPos);
      }, 0);
    }
  };

  const handleScriptTemplateChange = (e) => {
    setMessageTemplate(e.target.value);
  };

  useEffect(() => {
    const found = varButtons
      .filter((v) => messageTemplate.includes(v.key))
      .map((v) => v.key);
    setSelectedVars(found);
  }, [messageTemplate]);

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="row">
          <div className="col-12 p-4">
            <div className="bg-white rounded-lg shadow-lg p-4 w-full mx-auto">
              <table className="table table-striped table-bordered table-responsive-sm table-sm">
                <thead className="table-light">
                  <tr className="bg-gray-100">
                    <th>Supported Compliance Document Types</th>
                    <th>Status</th>
                    <th>View</th>
                  </tr>
                </thead>
                <tbody>
                  {DOCUMENT_TYPES.map((docType, index) => (
                    <tr key={index}>
                      <td>{docType}</td>
                      <td>
                        <div className="form-check form-switch">
                          <input
                            className="form-check-input !w-[40px] !h-[20px]"
                            type="checkbox"
                            id={`toggle-${index}`}
                          />
                        </div>
                      </td>
                      <td>
                        <button
                          type="button"
                          data-tooltip="View Details"
                          className="btn-sm btn-primary text-[#fff] btn"
                          data-bs-toggle="modal"
                          data-bs-target="#modalComplianceSettings"
                          onClick={() => handleViewClick(docType)}
                        >
                          <i className="ri-eye-line"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div
              className="modal fade"
              id="modalComplianceSettings"
              tabIndex={-1}
              aria-labelledby="modalComplianceSettingsLabel"
              aria-hidden="true"
            >
              <div className="modal-dialog modal-dialog-centered modal-xl">
                <div className="modal-content border-0">
                  <div className="modal-header p-2 px-3 bg-[#9c1510]">
                    <h4
                      className="modal-title text-white"
                      id="modalComplianceSettingsLabel"
                    >
                      Customizable Settings - {selectedDoc}
                    </h4>
                    <button
                      type="button"
                      className="btn-close btn-close-white"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    />
                  </div>
                  <div className="modal-body overflow-y-auto max-h-[500px] px-3 py-2">
                    <div
                      className="accordion accordion-flush accordionSettings"
                      id="accordionFlushExample"
                    >
                      <div className="row mt-3">
                        <div className="col-4 mb-2">
                          <label htmlFor="deadline" className="form-label mb-0">
                            Reminder (days before)
                          </label>
                          <input
                            id="deadline"
                            type="number"
                            className="form-control form-control-sm"
                            placeholder={5}
                          />
                        </div>
                        <div className="col-4 mb-2">
                          <label
                            htmlFor="employmentTypes"
                            className="form-label mb-0"
                          >
                            Employment type
                          </label>
                          <MultiSelect
                            className="form-control form-control-sm"
                            id="employmentTypes"
                            options={EMPLOYMENT_TYPES}
                            selectedValues={selectedEmploymentTypes}
                            onChange={handleEmploymentTypeChange}
                            placeholder="Select"
                          />
                        </div>
                        <div className="col-4 mb-2">
                          <label htmlFor="attempts" className="form-label mb-0">
                            Retry Attempts
                          </label>
                          <input
                            id="attempts"
                            type="number"
                            className="form-control form-control-sm"
                            placeholder={2}
                          />
                        </div>
                        <div className="col-12 mb-2 mt-3">
                          <label
                            htmlFor="scriptTemplate"
                            className="form-label"
                          >
                            AI call script
                          </label>
                          <div className="d-flex flex-wrap gap-2 mb-2">
                            {varButtons.map((v) => (
                              <button
                                type="button"
                                key={v.key}
                                onClick={() => {
                                  insertVariableAtCursor(v.key);
                                  setSelectedVars((prev) =>
                                    prev.includes(v.key)
                                      ? prev
                                      : [...prev, v.key]
                                  );
                                }}
                                className={`btn btn-sm transition-all ${
                                  selectedVars.includes(v.key)
                                    ? "bg-primary text-white hover:bg-[#0b5ed7]"
                                    : "btn-outline-secondary"
                                }`}
                              >
                                {v.label}
                              </button>
                            ))}
                          </div>
                          <textarea
                            ref={scriptTemplateRef}
                            className="form-control"
                            id="scriptTemplate"
                            rows={5}
                            value={messageTemplate}
                            onChange={handleScriptTemplateChange}
                            placeholder="Hi {caregiver_name}, this is a call from AI Agent of Home Care ."
                          />
                          <label
                            htmlFor="smsTemplate"
                            className="form-label mt-4"
                          >
                            Text message template
                          </label>
                          <textarea
                            className="form-control"
                            id="smsTemplate"
                            rows={5}
                            placeholder="Hii {caregiver_name}, your {compliance_item} is due {due_date}. Please submit it ."
                          />
                          {selectedDoc?.includes("Influenza Status") && (
                            <div className="col-12 mb-2 mt-4">
                              <label className="form-label mb-0">
                                Declination Form Settings
                              </label>
                              <div className="form-check mt-2">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="requireMaskAgreement"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="requireMaskAgreement"
                                >
                                  Require mask agreement
                                </label>
                              </div>
                              <div className="form-check mt-1">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="signedDeclinationRequired"
                                />
                                <label
                                  className="form-check-label"
                                  htmlFor="signedDeclinationRequired"
                                >
                                  Signed declination form required
                                </label>
                              </div>
                            </div>
                          )}
                          <section className="mt-6 p-4 rounded-lg bg-gray-50 border border-gray-100">
                            <h3 className="text-lg font-medium text-gray-800">
                              Escalation &amp; Follow-Up Rules
                            </h3>
                            <div className="flex items-center mt-2 mb-2">
                              <label
                                htmlFor="enableFollowUp"
                                className="form-check-label me-3 text-gray-800"
                              >
                                Enable Follow Up
                              </label>
                              <div className="form-check form-switch">
                                <input
                                  type="checkbox"
                                  id="enableFollowUp"
                                  className="form-check-input !w-[40px] !h-[20px]"
                                  onChange={() => setFollowUpEnabled((p) => !p)}
                                />
                              </div>
                            </div>
                            {followUpEnabled && (
                              <div className="col-7 mb-2">
                                <label
                                  htmlFor="escalationDays"
                                  className="form-label text-gray-700"
                                >
                                  Escalation Days: Days without upload before
                                  triggering an urgent follow-up call.
                                </label>
                                <input
                                  type="number"
                                  id="escalationDays"
                                  className="form-control form-control-sm"
                                  min={1}
                                  value={escalationDays}
                                  onChange={(e) =>
                                    setEscalationDays(e.target.value)
                                  }
                                />
                              </div>
                            )}
                          </section>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer bg-light pt-2 pb-2">
                    <div className="hstack gap-2 justify-content-end">
                      <button
                        type="button"
                        className="btn btn-danger btn-danger-new btn-padding"
                        data-bs-dismiss="modal"
                      >
                        <i className="ri-close-line align-bottom"></i>Close
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary flex items-center gap-1 btn-primary-new btn-padding"
                        id="addNewFolder"
                      >
                        Save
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
  );
}
