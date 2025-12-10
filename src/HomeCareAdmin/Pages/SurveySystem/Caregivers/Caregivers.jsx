
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Filter from "./Filter";
import { Link } from "react-router-dom";
// import Pagination from '../../../Pagination/Pagination'
// import Footer from '../../../Footer'

const Caregivers = () => {

  const caregiverform = {
    Code: "1234",
    lastname: "Wilson",
    firstname: "Charles",
    assignedcoor: "Robert Andrew Williams",
    dob: "12/10/2000",
    employmenttype: "HHA",
    language: "English",
    phone: "852-563-693	",
    icon: "ri-eye-line",
  };
  const caregiverdata = Array(49).fill(caregiverform);
  return (
    <>
    <UseTitle formattedTitle="Caregivers | Survey System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid mb-3">
            <Filter />
            <div className="row">
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-responsive-sm table-sm mb-0 main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>Code</th>
                            <th>Last Name</th>
                            <th>First Name</th>
                            <th>Assigned Coordinator</th>
                            <th>DOB</th>
                            <th>Employment Type</th>
                            <th>Language</th>
                            <th>Phone</th>
                            <th className="text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {caregiverdata.map((item, id) => (
                            <tr key={id}>
                              <td>{item.Code}</td>
                              <td>Smith</td>
                              <td>Robert</td>
                              <td>William Joseph Brown</td>
                              <td>11/15/2000</td>
                              <td>HHA</td>
                              <td>English</td>
                              <td>125-563-693</td>
                              <td className="sm-btn text-end pe-2">
                                <Link
                                  className="btn btn-primary btn-primary-new  btn-sm"
                                  
                                  data-tooltip="View"
                                  to="/admin/survey-system/patients/caregiver-view"
                                >
                                  {" "}
                                  <i className="ri-eye-line label-icon align-middle" />{" "}
                                </Link>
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
        </div>
      </div>
    </>
  );
};

export default Caregivers;
