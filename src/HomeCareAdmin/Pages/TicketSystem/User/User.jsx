import { useEffect, useState } from 'react'
import Filter from '../User/Filter'
import { Link } from 'react-router-dom'
import Pagination from '../../../Components/Pagination/Pagination'
import UseTitle from '../../../../Utility/UseTitle/UseTitle'

const User = () => {

  const [currentRecords, setCurrentRecords] = useState([]);

  const users = [
    {
      firstName: "Russell",
      lastName: "Stanley",
      phone: "(711) 265-9193",
      email: "Russell@gmail.com",
      createdDate: "03/26/2024 09:37 AM",
      is2FAEnabled: true,
      status: "Active",
    },

  ];

  useEffect(() => {
    const tooltipTriggerList = document.querySelectorAll('[]');
    tooltipTriggerList.forEach((tooltip) => {
      new window.bootstrap.Tooltip(tooltip);
    });
  }, []);

  return (
    <>
    <UseTitle formattedTitle="User | Ticketing System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <Filter />
            <div>
              <div className="card-body">
                <div className="row gy-4">
                  <div className="col-xxl-12 col-md-12 mt-2 mb-2">
                    <div className="text-end">
                      <Link className="ft-13 btn-padding btn btn-success btn-success-new " to="/admin/ticketing-system/user/add-user">
                      Add New User
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="col-xl-12">
                <div className="card mb-2">
                  <div className="card-body p-2">
                    <div className="live-preview">
                      <div className="table-responsive">
                        <table className="table-users table table-striped table-bordered table-responsive-sm table-sm mb-0">
                          <thead className="table-light">
                            <tr>
                              <th>
                                <input className="form-check-input" type="checkbox" />
                              </th>
                              <th>First Name</th>
                              <th>Last Name</th>
                              <th>Phone</th>
                              <th>Email</th>
                              <th>Created Date</th>
                              <th>2FA Status</th>
                              <th>Status</th>
                              <th className="w-130 text-center">Action</th>
                            </tr>
                          </thead>
                          <tbody className="fastatus">
                            {currentRecords.map((user, index) => (
                              <tr key={index}>
                                <td>
                                  <input className="form-check-input" type="checkbox" />
                                </td>
                                <td>{user.firstName}</td>
                                <td>{user.lastName}</td>
                                <td>{user.phone}</td>
                                <td>{user.email}</td>
                                <td>{user.createdDate}</td>
                                <td>
                                  <div className="form-check form-switch form-switch-md">
                                    <input className="form-check-input" type="checkbox" role="switch" defaultChecked={user.is2FAEnabled} />
                                  </div>
                                </td>
                                <td>
                                  <span className={`badge rounded-pill ${user.status === "Active" ? "bg-success" : "bg-danger"}`}>
                                    {user.status}
                                  </span>
                                </td>
                                <td className="sm-btn text-end">
                                  <Link to="/admin/ticketing-system/user/edit-user" className="btn btn-danger btn-info-new btn-sm me-1">
                                    <i className="ri-pencil-line label-icon align-middle" />
                                  </Link>
                                  <button type="button" className="btn btn-warning btn-warning-new btn-sm me-1" data-bs-toggle="modal" data-bs-target="#changepassword">
                                    <i className="ri-lock-password-line label-icon align-middle"></i>
                                  </button>
                                  <button type="button" className="btn btn-danger btn-danger-new btn-sm" data-bs-toggle="modal" data-bs-target="#deleteuser">
                                    <i className="ri-delete-bin-6-line label-icon align-middle"></i>
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className='flex justify-end'>
              <Pagination data={users} recordsPerPage={5} setCurrentRecords={setCurrentRecords} />
            </div>

          </div>
        </div>
      </div>

      {/* modal start */}
      <div className="modal fade zoomIn" id="deleteuser" tabIndex="-1" aria-labelledby="createFolderModalLabel"
        aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-success-subtle brn-bg">

              <button type="button" className="btn-close" data-bs-dismiss="modal" id="addFolderBtn-close"
                aria-label="Close"></button>
            </div>
            <div className="modal-body text-center">
              <svg className='mx-auto mb-4' viewBox="0 0 24 24" width="100" height="100" fill="none" >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                <g id="SVGRepo_iconCarrier"> <path d="M16 8L8 16M8.00001 8L16 16M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#000000" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"></path>
                </g></svg>
              <h2 className='text-center mb-2'>Are you sure?</h2>
              <p className='text-center'>Do you really want to delete these records? This process cannot be undone.</p>
            </div>
            <div className="modal-footer justify-content-center">
              <button type="button" className="btn btn-secondary" data-dismiss="modal">Cancel</button>
              <button type="button" className="btn btn-danger">Delete</button>
            </div>

          </div>
        </div>
      </div>
      {/* modal end */}

      {/* modal change password start */}
      <div className="modal fade zoomIn" id="changepassword" tabIndex="-1" aria-labelledby="createFolderModalLabel"
        aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content border-0">
            <div className="modal-header p-2 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="createFolderModalLabel">Change Password</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" id="addFolderBtn-close"
                aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form autoComplete="off" className="needs-validation createfolder-form" id="createfolder-form" noValidate>
                <div className="row">
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="foldername-input" className="form-contrl mb-0">Password <span className="red">*</span></label>
                      <input type="text" className="form-control form-control-sm w-100 w-100" placeholder='Password' />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="mb-3">
                      <label htmlFor="foldername-input" className="form-contrl mb-0">Confirm Password <span className="red">*</span></label>
                      <input type="text" className="form-control form-control-sm w-100 w-100" placeholder='Confirm Password' />
                    </div>
                  </div>
                </div>
              </form>
            </div>
            <div className="modal-footer bg-light pt-2 pb-2">
              <div className="hstack gap-2 justify-content-end">
                <button type="button" className="btn btn-danger btn-danger-new btn-padding" data-bs-dismiss="modal"><i className="ri-close-line align-bottom" />
                  Close</button>
                <button type="submit" className="btn btn-primary btn-primary-new btn-padding" id="addNewFolder">Save</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* modal change password end */}
    </>
  )
}

export default User
