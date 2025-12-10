import React from 'react'

export default function PatientIntake() {

  const intakeList = [
    {
      intakeId: "PT-1023",
      patient: "John Doe",
      type: "PT",
      source: "Referral",
      status: "In Progress",
      date: "10/25/2025"
    },
    {
      intakeId: "PT-1024",
      patient: "Emily Smith",
      type: "OT",
      source: "Walk-in",
      status: "Completed",
      date: "10/26/2025"
    },
    {
      intakeId: "PT-1025",
      patient: "Robert Brown",
      type: "Speech",
      source: "Online",
      status: "In Review",
      date: "10/27/2025"
    }
  ];

  const statusSummary = [
    { name: "In Review", count: 12 },
    { name: "Completed", count: 86 },
    { name: "Discharged", count: 5 }
  ];

  return (
    <>
      <div className="col-span-1 bg-white rounded-lg shadow-lg p-3">
        <div className="card-header card-header-title">
          <h4 className="mb-2 text-theme-red fw-600">Patient Intake By</h4>
        </div>

        <table className="table table-striped table-bordered table-responsive-sm table-sm">
          <thead className='table-light'>
            <tr>
              <th>Intake ID</th>
              <th>Patient</th>
              <th>Type</th>
              <th>Source</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {intakeList.map((item, index) => (
              <tr key={index}>
                <td>{item.intakeId}</td>
                <td>{item.patient}</td>
                <td>{item.type}</td>
                <td>{item.source}</td>
                <td>{item.status}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-1">
          <div className="col-sm">
            <div className="text-muted">
              Showing <span className="fw-semibold">5</span> of{" "}
              <span className="fw-semibold">20</span> Results
            </div>
          </div>
          <div className="col-sm-auto mt-3 mt-sm-0">
            <ul className="pagination pagination-sm mb-0">
              <li className="page-item disabled">
                <button className="page-link me-1 rounded">←</button>
              </li>
              <li className="page-item active">
                <button className="page-link me-1 rounded">1</button>
              </li>
              <li className="page-item disabled">
                <button className="page-link">→</button>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </>
  )
}
