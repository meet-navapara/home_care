import { useRef, useState, useEffect } from "react";

export default function ClockReminderSetting() {
  const [afterStartMin, setAfterStartMin] = useState(15);
  const [afterEndMin, setAfterEndMin] = useState(10);
  const [notClockedInDays, setNotClockedInDays] = useState(3);
  const [notClockedOutDays, setNotClockedOutDays] = useState(1);
  const [selectedVars, setSelectedVars] = useState([]);
  const [disciplines, setDisciplines] = useState({
    PA: true,
    PCA: true,
    HHA: false,
    RN: false,
  });
  const [messageTemplate, setMessageTemplate] = useState(
    "Hi {caregiver_name}, please remember to clock in."
  );
  const [shape, setShape] = useState("expanded");
  const textareaRef = useRef(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("reminderSettings");
      if (raw) {
        const parsed = JSON.parse(raw);
        setAfterStartMin(parsed.afterStartMin ?? 15);
        setAfterEndMin(parsed.afterEndMin ?? 10);
        setNotClockedInDays(parsed.notClockedInDays ?? 3);
        setNotClockedOutDays(parsed.notClockedOutDays ?? 1);
        setDisciplines(
          parsed.disciplines ?? { PA: true, PCA: true, HHA: false, RN: false }
        );
        setMessageTemplate(
          parsed.messageTemplate ??
            "Hi {caregiver_name}, please remember to clock in."
        );
        setShape(parsed.shape ?? "expanded");
      }
    } catch (e) {
      console.error("Failed to load reminderSettings:", e);
    }
  }, []);

  const varButtons = [
    { key: "{caregiver_name}", label: "Caregiver Name" },
    { key: "{caregiver_code}", label: "Caregiver Code" },
    { key: "{patient_name}", label: "Patient Name" },
    { key: "{visit_date}", label: "Visit Date" },
    { key: "{scheduled_start}", label: "Scheduled Start Time" },
    { key: "{scheduled_end}", label: "Scheduled End Time" },
  ];

  function toggleDiscipline(key) {
    setDisciplines((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function insertVariableAtCursor(variable) {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const before = messageTemplate.substring(0, start);
    const after = messageTemplate.substring(end);
    const newVal = before + variable + after;
    setMessageTemplate(newVal);
    setTimeout(() => {
      ta.focus();
      const pos = start + variable.length;
      ta.selectionStart = ta.selectionEnd = pos;
    }, 0);
  }

  function handleSave() {
    const payload = {
      afterStartMin,
      afterEndMin,
      notClockedInDays,
      notClockedOutDays,
      disciplines,
      messageTemplate,
      shape,
    };
    try {
      localStorage.setItem("reminderSettings", JSON.stringify(payload));
      alert("Settings saved");
    } catch (e) {
      console.error(e);
      alert("Failed to save settings");
    }
  }

  function handleReset() {
    setAfterStartMin(0);
    setAfterEndMin(0);
    setNotClockedInDays(0);
    setNotClockedOutDays(0);
    setDisciplines({ PA: false, PCA: false, HHA: false, RN: false });
    setMessageTemplate("");
    setShape("expanded");
    localStorage.removeItem("reminderSettings");
  }

  useEffect(() => {
    const found = varButtons
      .filter((v) => messageTemplate.includes(v.key))
      .map((v) => v.key);

    setSelectedVars(found);
  }, [messageTemplate]);

  return (
    <div id="layout-wrapper" className="min-h-screen bg-gray-50 p-6">
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12 col-xl-10 mx-auto">
                <div className="card shadow-sm border rounded-lg overflow-hidden">
                  <div className="row text-center bg-[#dff0fa] rounded-t-2xl p-3">
                    <div>
                      <p className="text-[#9c1510] text-[22px] fw-600">
                        Reminder Settings
                      </p>
                    </div>
                  </div>
                  <div className="card-body p-5">
                    <form id="reminderForm">
                      <div className="mb-6">
                        <h5 className="fw-semibold text-gray-800 mb-4">
                          Clock-In & Clock-Out Reminder Timing
                        </h5>
                        <div className="row g-4">
                          <div className="col-md-6">
                            <label className="form-label fw-medium mb-1">
                              Send reminder (minutes after scheduled start time)
                            </label>
                            <div className="form-text mb-2">
                              Enter how many minutes after the scheduled start
                              time the system should send a reminder to
                              caregivers who have not clocked in.
                            </div>
                            <input
                              type="number"
                              className="form-control"
                              min="0"
                              value={afterStartMin}
                              onChange={(e) =>
                                setAfterStartMin(Number(e.target.value) || 0)
                              }
                              placeholder="15"
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label fw-medium mb-1">
                              Send reminder (minutes after scheduled end time)
                            </label>
                            <div className="form-text mb-2">
                              Enter how many minutes after the scheduled end
                              time the system should send a reminder to
                              caregivers who have not clocked out.
                            </div>
                            <input
                              type="number"
                              className="form-control"
                              min="0"
                              value={afterEndMin}
                              onChange={(e) =>
                                setAfterEndMin(Number(e.target.value) || 0)
                              }
                              placeholder="10"
                            />
                          </div>
                        </div>
                      </div>
                      <hr className="my-5" />
                      <div className="mb-6">
                        <h5 className="fw-semibold text-gray-800 mb-4">
                          Lookback Window
                        </h5>
                        <div className="row g-4">
                          <div className="col-md-6">
                            <label className="form-label fw-medium mb-1">
                              Remind caregivers not clocked in (days)
                            </label>
                            <div className="form-text mb-2">
                              Enter how many days back the system should look
                              for caregivers who did not clock in. When found,
                              the system will send a reminder based on the
                              minutes after scheduled start setting configured
                              above.
                            </div>
                            <input
                              type="number"
                              className="form-control"
                              min="0"
                              value={notClockedInDays}
                              onChange={(e) =>
                                setNotClockedInDays(Number(e.target.value) || 0)
                              }
                              placeholder="3"
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label fw-medium mb-1">
                              Remind caregivers not clocked out (days)
                            </label>
                            <div className="form-text mb-2">
                              Enter how many days back the system should look
                              for caregivers who did not clock out. When found,
                              the system will send a reminder based on the
                              minutes after scheduled end setting configured
                              above.
                            </div>
                            <input
                              type="number"
                              className="form-control"
                              min="0"
                              value={notClockedOutDays}
                              onChange={(e) =>
                                setNotClockedOutDays(
                                  Number(e.target.value) || 0
                                )
                              }
                              placeholder="1"
                            />
                          </div>
                        </div>
                      </div>
                      <hr className="my-5" />
                      <div className="mb-6">
                        <h5 className="fw-semibold text-gray-800 mb-3">
                          Disciplines
                        </h5>
                        <div className="form-text mb-3">
                          Select which disciplines these reminders apply to:
                        </div>
                        <div className="row g-3">
                          {Object.keys(disciplines).map((d) => (
                            <div key={d} className="col-lg-3 col-md-6">
                              <div className="d-flex justify-content-between align-items-center px-3 py-3 border rounded hover:border-primary transition-all">
                                <span className="fw-medium text-gray-800">
                                  {d}
                                </span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                  <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={!!disciplines[d]}
                                    onChange={() => toggleDiscipline(d)}
                                  />
                                  <div
                                    className={
                                      "w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                                    }
                                  ></div>
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <hr className="my-5" />
                      <div className="mb-6">
                        <h5 className="fw-semibold text-gray-800 mb-3">
                          Message Template
                        </h5>
                        <div className="mb-4">
                          <div className="d-flex flex-wrap gap-2 mb-3">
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
                                    ? "bg-primary text-white hover:bg-blue-700"
                                    : "btn-outline-secondary"
                                }`}
                              >
                                {v.label}
                              </button>
                            ))}
                          </div>
                        </div>
                        <textarea
                          id="messageTemplate"
                          className="form-control"
                          rows={4}
                          ref={textareaRef}
                          value={messageTemplate}
                          onChange={(e) => setMessageTemplate(e.target.value)}
                          placeholder="Hi {caregiver_name}, please remember to clock in."
                        />
                      </div>
                      <div className="d-flex justify-content-end gap-3 pt-4">
                        <button
                          type="button"
                          id="saveBtn"
                          className="btn btn-primary px-5"
                          onClick={handleSave}
                        >
                          Save Settings
                        </button>
                      </div>
                    </form>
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
