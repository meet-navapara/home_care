import React from "react";
import PatientIntake from "./PatientIntake";
import PatientByStatus from "./PatientByStatus";
import PatientIntakeType from "./PatientIntakeType";
import PatientIntakeCompleted from "./PatientIntakeCompleted";

const people = [
  {
    name: "Call patient — John Doe",
    time: "10:00 AM • Confirm documents",
    status: "offline",
    lastSeen: "3h ago",
  },
  {
    name: "Complete intake — #PT-1023",
    time: "12:30 PM • Missing signature",
    status: "offline",
    lastSeen: "3h ago",
  },
  {
    name: "Assign caregiver — Maria S.",
    time: "3:00 PM • Availability check",
    status: "online",
    lastSeen: "5h ago",
  },
  {
    name: "Verify insurance — #PT-1045",
    time: "4:15 PM • Policy number pending",
    status: "offline",
    lastSeen: "3h ago",
  },
  {
    name: "Update patient records — Emily R.",
    time: "5:30 PM • Address change request",
    status: "offline",
    lastSeen: "3h ago",
  },
  {
    name: "Schedule follow-up — #PT-1080",
    time: "6:00 PM • Doctor availability",
    status: "offline",
    lastSeen: "3h ago",
  },
];

export default function Dashboard() {
  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid mt-2">
          <div className="row">
            <div className="col-6">
              <PatientIntakeType />
            </div>

            <div className="col-6">
              <div className="card">
                <div className="card-header card-header-title">
                  <h4 className="mb-2 text-theme-red fw-600">
                   To Do List for the Day
                  </h4>
                </div>

                <div className="card-body h-[300px] overflow-y-scroll hide-scrollbar">
                  <ul className="divide-y divide-gray-100">
                    {people.map((person, index) => (
                      <li
                        key={index}
                        className="flex justify-between gap-x-6 py-2"
                      >
                        <div className="flex min-w-0 gap-x-4">
                          <div className="min-w-0 flex-auto">
                            <p className="text-sm font-semibold text-gray-900">
                              {person.name}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {person.time}
                            </p>
                          </div>
                        </div>

                        <div className="hidden shrink-0 sm:flex sm:flex-col sm:items-end">
                          {person.status === "online" ? (
                            <div className="mt-1 flex items-center gap-x-1.5">
                              <div className="flex-none rounded-full bg-emerald-500/20 p-1">
                                <div className="size-1.5 rounded-full bg-emerald-500" />
                              </div>
                              <p className="text-xs text-gray-500">
                                Last seen {person.lastSeen}
                              </p>
                            </div>
                          ) : (
                            <p className="mt-1 text-xs text-gray-500">
                              Last seen {person.lastSeen}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="row mb-3">
            <div className="col-lg-6">
              <PatientByStatus />
            </div>
            <div className="col-lg-6">
              <PatientIntake />
            </div>
          </div>
          <div className="row mb-3">
            <div className="col-lg-6">
              <PatientIntakeCompleted />
            </div>
            <div className="col-lg-6">

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
