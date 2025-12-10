import React from 'react'

export default function PatientByStatus() {
  return (
    <>
      <div className="col-span-1 bg-white rounded-lg shadow-lg p-3">
        <div className="card-header card-header-title">
          <h4 className="mb-2 text-theme-red fw-600">Patients By Status</h4>
        </div>
        <table className="table table-striped table-bordered table-responsive-sm table-sm">
          <tbody>
            <tr>
              <td>New</td>
              <td className="text-end">24</td>
            </tr>
            <tr>
              <td>In Review</td>
              <td className="text-end">12</td>
            </tr>
            <tr>
              <td>Completed</td>
              <td className="text-end">86</td>
            </tr>
            <tr>
              <td>Discharged</td>
              <td className="text-end">5</td>
            </tr>
          </tbody>
        </table>
        <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-1">
          <div className="col-sm">
            <div className="text-muted">
              Showing <span className="fw-semibold">5</span> of{" "}
              <span className="fw-semibold">20</span>Results
            </div>
          </div>
          <div className="col-sm-auto mt-3 mt-sm-0">
            <ul className="pagination pagination-sm mb-0 ">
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
  );
}
