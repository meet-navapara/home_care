import React, { useState } from "react";

export default function CallConfigurationForm() {
  const [form, setForm] = useState({
    startTime: "",
    endTime: "",
    daysBeforeDeadline: 5,
    retryAttempts: 12,
    script: "",
    sms: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submit (API or other logic)
    // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
    alert("Form submitted: " + JSON.stringify(form, null, 2));
  };

  return (
    <div className="flex items-center justify-center ">
      <form
        className="bg-white rounded-xl shadow-lg  w-full p-8"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left column */}
          <div>
            <h3 className="font-semibold mb-3 text-lg text-gray-700">
              Schedule Settings
            </h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-600">
                Start Call Time
              </label>
              <select
                className="form-select w-full rounded border-gray-200 focus:border-blue-400"
                name="startTime"
                value={form.startTime}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option>9:00 AM</option>
                <option>10:00 AM</option>
                <option>11:00 AM</option>
                <option>12:00 PM</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-600">
                End Call Time
              </label>
              <select
                className="form-select w-full rounded border-gray-200 focus:border-blue-400"
                name="endTime"
                value={form.endTime}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>
                <option>9:00 AM</option>
                <option>10:00 AM</option>
                <option>11:00 AM</option>
                <option>12:00 PM</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-600">
                Days Before Deadline
              </label>
              <input
                type="number"
                name="daysBeforeDeadline"
                className="form-control w-full rounded border-gray-200 focus:border-blue-400"
                min={1}
                value={form.daysBeforeDeadline}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-600">
                Retry Attempts
              </label>
              <input
                type="number"
                name="retryAttempts"
                className="form-control w-full rounded border-gray-200 focus:border-blue-400"
                min={1}
                value={form.retryAttempts}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          {/* Right column */}
          <div>
            <h3 className="font-semibold mb-3 text-lg text-gray-700">
              Call Script Template
            </h3>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1 text-gray-600">
                Script Template
              </label>
              <textarea
                name="script"
                rows={5}
                className="form-control w-full rounded border-gray-200 focus:border-blue-400"
                placeholder="Hi {caregiver_name}, this is a call from AI Agent of Home Care. I'm following up because your {attendance_item} is due on {due_date}, and we haven't received it yet. Please email it to the office as soon as possible. Would you like me to send you a link with the information so you don't forget?"
                value={form.script}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-600">
                SMS Template
              </label>
              <textarea
                name="sms"
                rows={5}
                className="form-control w-full rounded border-gray-200 focus:border-blue-400"
                placeholder="{caregiver_name}, your {attendance_item} is due {due_date}. Please submit it to the office at xx@aiagent.com. Thank you."
                value={form.sms}
                onChange={handleChange}
                required
              />
            </div>
          </div>
        </div>
        <div className="mt-8 flex justify-end">
          <button
            type="submit"
            className="btn bg-blue-600 hover:bg-blue-700 text-white px-6 py-2  shadow"
          >
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
}
