
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import Filter from "./Filter";



const PendingPatientSurvey = () => {



const singleObject = {
    id: 1,
    patient_id: 12345689,
    admission_id: "AIOLOQRT",
    ln: "Smith",
    fn: "Robert",
    Contract: "Health National(HN)",
    assignedCoor: "Admin",
    gender: "male",
    dob: "12/10/2002",
    language: "english",
    Phone: "125-563-693",
    Sent: "12/10/2024 10:00PM",
    icon: "ri-send-plane-line",
  };
  
  const allData = Array(100).fill(singleObject);

  return (
    <>
    <UseTitle formattedTitle="Pending Patients Survey | Survey System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid mb-4">
            <div className="card mb-3 mt-3">
              <Filter />
            </div>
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
                            <th>Last Name</th>
                            <th>First Name</th>
                            <th>Contract</th>
                            <th>Assigned Coordinator</th>
                            <th>Gender</th>
                            <th>DOB</th>
                            <th>Language</th>
                            <th>Phone</th>
                            <th>Sent</th>
                            <th className="text-center width-action-block">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {allData.map((item) => (
                            <tr key={item.id}>
                              <td>{item.patient_id}</td>
                              <td>{item.admission_id}</td>
                              <td>{item.ln}</td>
                              <td>{item.fn}</td>
                              <td>{item.Contract}</td>
                              <td>{item.assignedCoor}</td>
                              <td>{item.gender}</td>
                              <td>{item.dob}</td>
                              <td>{item.language}</td>
                              <td>{item.Phone}</td>
                              <td>{item.Sent}</td>
                              <td className="sm-btn text-end pe-2">
                                <button type="button" className="btn btn-primary btn-primary-new  btn-sm"  data-tooltip="Send">
                                  <i className={item.icon + " label-icon align-middle"} />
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
        </div>
      </div>
    </>
  );
};

export default PendingPatientSurvey;
