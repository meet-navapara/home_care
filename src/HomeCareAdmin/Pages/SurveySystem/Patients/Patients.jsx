import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Filter from "./Filter";

import { Link } from "react-router-dom";

const Patients = () => {
  const patientform = {
    patientid: "12345689",
    admissionid: "AIOLOQRT",
    lastname: "Smith",
    firstname: "Dainel",
    contract: "Natioanl Care(NC)	",
    assignedcoor: "Joseph",
    gendar: "Male",
    dob: "12/10/2000",
    language: "English",
    phone: "852-563-693	",
    completed: "Joseph Daniel",
    datecompleted: "11/15/2024",
    icon: "ri-eye-line",
  };

  const patientdata = Array(50).fill(patientform);
  return (
    <>
    <UseTitle formattedTitle="Patients | Survey System" />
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
                            <th>Patient ID</th>
                            <th>Admission ID</th>
                            <th>L. Name</th>
                            <th>F. Name</th>
                            <th>Contract </th>
                            <th>Assigned Coordinator</th>
                            <th>Gender</th>
                            <th>DOB</th>
                            <th>Language</th>
                            <th>Phone</th>
                            <th>Completed By</th>
                            <th>Date Completed</th>
                            <th className="text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {patientdata.map((item, i) => (
                            <tr key={i}>
                              <td>{item.patientid}</td>
                              <td>{item.admissionid}</td>
                              <td>{item.lastname}</td>
                              <td>{item.firstname}</td>
                              <td>{item.contract}</td>
                              <td>{item.assignedcoor}</td>
                              <td>{item.gendar}</td>
                              <td>{item.dob}</td>
                              <td>{item.language}</td>
                              <td>{item.phone}</td>
                              <td>{item.completed}</td>
                              <td>{item.completed}</td>
                              <td className="sm-btn text-end pe-2">
                                <Link
                                  className="btn btn-primary btn-primary-new  btn-sm"
                                  
                                  data-tooltip="View"
                                  to="/admin/survey-system/patients/patient-view"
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

export default Patients;
