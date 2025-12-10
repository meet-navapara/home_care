import React,{useState} from 'react'
import TopNavBar from '../TopNavBar'
import Filter from './Filter'
import UseTitle from '../../../../Utility/UseTitle/UseTitle';
// import Pagination from '../../../Pagination/Pagination'
// import Footer from '../../../Footer'

const CaregiverSurvey = () => {
    const [currentRecord,setCurrentRecords] = useState([]);
  
 const caregiverdata = {
    Code: 1235,
    lastname: "Johnson",
    firstname: "Dainel",
    dob: "11/15/2000",
    employmenttype: "HHA",
    language: "english",
    Phone: "125-563-693",
    Sent: "12/10/2024 10:00PM",
    icon: "ri-send-plane-line",
 }
 const datacaregiver = Array(50).fill(caregiverdata);
 

  return (
    <>
    <UseTitle formattedTitle="Pending Caregiver Survey | Survey System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid mb-4">
            <Filter />
            <div className="mt-1 mb-2 align-items-center text-end">
              <a
                className="btn btn-success btn-success-new ft-13 text-white btn-padding"
                href="#;"
              >
                <i className="ri-add-line label-icon align-middle" /> Add Survey
              </a>
            </div>
            {/*listing start*/}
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
                            <th>DOB</th>
                            <th>Employment Type</th>
                            <th>Language</th>
                            <th>Phone</th>
                            <th>Sent</th>
                            <th className="text-center width-action-block">
                              Action
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentRecord.map((item, id) => (
                            <tr key={id}>
                              <td>{item.Code}</td>
                              <td>{item.lastname}</td>
                              <td>{item.firstname}</td>
                              <td>{item.dob}</td>
                              <td>{item.employmenttype}</td>
                              <td>{item.language}</td>
                              <td>{item.Phone}</td>
                              <td>{item.Sent}</td>
                              <td className="sm-btn text-end pe-2">
                                <button
                                  type="button"
                                  className="btn btn-primary btn-primary-new  btn-sm"
                                  
                                  data-tooltip="Send"
                                >
                                  <i
                                    className={
                                      item.icon + " label-icon align-middle"
                                    }
                                  />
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
            {/* <Pagination
              data={datacaregiver}
              recordsPerPage={8}
              setCurrentRecords={setCurrentRecords}
            />
            <Footer /> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default CaregiverSurvey
