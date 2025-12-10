import Filter from "./Filter";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function UserMaintenace() {
  const [selectedUserId, setSelectedUserId] = useState(null);

  const users = [
    {
      id: 1,
      role: "Admin",
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      mobile: "(123) 456-7890",
      status: "Active",
    },
    {
      id: 2,
      role: "Coordinator",
      firstName: "Emily",
      lastName: "Smith",
      email: "emily.smith@example.com",
      mobile: "(555) 222-3333",
      status: "Inactive",
    },
    {
      id: 3,
      role: "Viewer",
      firstName: "Robert",
      lastName: "Brown",
      email: "robert.brown@example.com",
      mobile: "(777) 888-9999",
      status: "Active",
    },
  ];

  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center my-3">
              <h4 className="mb-0 fw-600">User Maintenance</h4>
              <Link
                to="/mockups/admin/patients-intake-portal/user-maintenance/add"
                className="btn btn-primary btn-sm"
              >
                + Add User
              </Link>
            </div>
            <Filter />
            <div className="card border-0 shadow-sm">
              <div className="card-header card-header-title bg-white border-0 pb-0">
                <h5 className="mb-2 text-theme-red fw-600">Users List</h5>
              </div>
              <div className="card-body pt-2">
                <div className="table-responsive-sm">
                  <table className="table table-striped table-bordered table-sm mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Role</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Status</th>
                        <th className="text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id}>
                          <td>{user.role}</td>
                          <td>{user.firstName}</td>
                          <td>{user.lastName}</td>
                          <td>{user.email}</td>
                          <td>{user.mobile}</td>
                          <td>
                            <span
                              className={
                                "badge rounded-pill px-2 " +
                                (user.status === "Active"
                                  ? "bg-success-subtle text-success"
                                  : "bg-danger-subtle text-danger")
                              }
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="text-center">
                            <div className="flex gap-2">
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                data-bs-toggle="modal"
                                data-bs-target="#log-modal"
                                data-user-id={user.id}
                                data-tooltip="View Audit Log"
                              >
                                <i className="ri-pencil-line align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm"
                                data-tooltip="Delete User"
                              >
                                <i className="ri-delete-bin-line align-middle" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="align-items-center pt-2 justify-content-between row text-center text-sm-start mb-1">
                  <div className="col-sm">
                    <div className="text-muted">
                      Showing{" "}
                      <span className="fw-semibold">{users.length}</span> of{" "}
                      <span className="fw-semibold">{users.length}</span>{" "}
                      Results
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
                      <li className="page-item">
                        <button className="page-link">→</button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
      <div
        className="modal fade zoomIn chatbox-modal"
        id="log-modal"
        tabIndex={-1}
        aria-labelledby="editUserModalLabel"
        aria-hidden="true"
        data-bs-backdrop="static"
        data-bs-keyboard="false"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content border-0">
            <div className="modal-header p-3 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="editUserModalLabel">
                Edit User
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              />
            </div>

            <div className="modal-body p-3">
              <form>
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label">First Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="First Name"
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Last Name</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Last Name"
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email"
                    />
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Status</label>
                    <select className="form-select">
                      <option>Active</option>
                      <option>Inactive</option>
                    </select>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Password</label>
                    <div className="input-group">
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Password"
                      />
                      <span className="input-group-text">
                        <i className="ri-eye-off-line" />
                      </span>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <label className="form-label">Confirm Password</label>
                    <div className="input-group">
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Confirm Password"
                      />
                      <span className="input-group-text">
                        <i className="ri-eye-off-line" />
                      </span>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            <div className="modal-footer justify-content-end">
              <button
                type="button"
                className="btn btn-light"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button type="button" className="btn btn-primary">
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
