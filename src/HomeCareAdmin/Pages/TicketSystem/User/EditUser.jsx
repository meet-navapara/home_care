import Footer from "../../../Footer";
import { Link } from "react-router-dom";

const EditUser = () => {
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="pg-title mt-3">
              <ul className="ps-0 mb-0">
                <li>
                  <h4>Edit User</h4>
                </li>
                <li>
                  <Link
                    className="ft-13 btn-padding btn btn-success btn-success-new "
                    to="/admin/ticketing-system/user"
                  >
                    Edit User
                  </Link>
                </li>
                <div className="clear-both" />
              </ul>
            </div>
            <div className="card mt-2">
              <div className="card-body">
                <div className="row gy-1">
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      First Name <span className="red">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="First Name"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Last Name <span className="red">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="Last Name"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Profile Image
                    </label>
                    <div className="input-group">
                      <input
                        type="file"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="profile Image"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Email <span className="red">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="Email"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <div>
                      <div>
                        <label htmlFor="true" className="form-label mb-0">
                          Role
                        </label>
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option selected>Select</option>
                          <option value={1}>Role1</option>
                          <option value={2}>Role2</option>
                          <option value={3}>Role3</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <div>
                      <div>
                        <label htmlFor="true" className="form-label mb-0">
                          Status<span className="red">*</span>
                        </label>
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option selected>Select</option>
                          <option value={1}>Active</option>
                          <option value={2}>Inactive</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Phone <span className="red">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="Phone"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Extension <span className="red">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="Extension"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Max Tickets <span className="red">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="Max Tickets"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Password <span className="red">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="Password"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6 mb-2">
                    <label htmlFor="basiInput" className="form-label mb-0">
                      Confirm Password <span className="red">*</span>
                    </label>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control form-control-sm w-100 w-100"
                        id="inlineFormInputGroupUsername"
                        placeholder="Confirm Password"
                      />
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6">
                    <div>
                      <div>
                        <label htmlFor="true" className="form-label mb-0">
                          Skills<span className="red">*</span>
                        </label>
                        <select
                          className="form-select form-select-sm mb-3"
                          aria-label="Default select example"
                        >
                          <option selected>Select</option>
                          <option value={1}>Timesheet</option>
                          <option value={2}>Direct Deposite</option>
                          <option value={1}>Employment Verification</option>
                          <option value={2}>PTO Sick</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="col-xxl-3 col-md-6">
                    <div>
                      <button
                        type="submit"
                        className="btn btn-primary btn-primary-new btn-padding"
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default EditUser;
