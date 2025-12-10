import React from 'react'
import { Link } from 'react-router-dom'
const Listing = () => {
  return (
    <>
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
                    <tr>
                    <td>1234</td>
                    <td>Smith</td>
                    <td>Robert</td>
                    <td>William Joseph Brown</td>
                    <td>11/15/2000</td>
                    <td>HHA</td>
                    <td>English</td>
                    <td>125-563-693</td>
                    <td className="sm-btn text-end pe-2">
                    <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>5698</td>
                    <td>Johnson</td>
                    <td>Dainel</td>
                    <td>Robert Andrew Williams</td>
                    <td>11/18/1998</td>
                    <td>PA</td>
                    <td>Japanese</td>
                    <td>852-563-693</td>
                    <td className="sm-btn text-end pe-2">
                       <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>0125</td>
                    <td>Wilson</td>
                    <td>Charles</td>
                    <td>Thomas Edward Martinez</td>
                    <td>8/11/1999</td>
                    <td>HCSS</td>
                    <td>Japanese</td>
                    <td>852-563-693</td>
                    <td className="sm-btn text-end pe-2">
                       <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>5826</td>
                    <td>Smith</td>
                    <td>Robert</td>
                    <td>Christopher Brian</td>
                    <td>11/25/2000</td>
                    <td>HCSS</td>
                    <td>English</td>
                    <td>125-563-693</td>
                    <td className="sm-btn text-end pe-2">
                       <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>6398</td>
                    <td>Johnson</td>
                    <td>Dainel</td>
                    <td>John David </td>
                    <td>12/11/1996</td>
                    <td>HHA</td>
                    <td>Japanese</td>
                    <td>852-563-693</td>
                    <td className="sm-btn text-end pe-2">
                       <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>2154</td>
                    <td>Wilson</td>
                    <td>Charles</td>
                    <td>James Michael</td>
                    <td>8/20/2000</td>
                    <td>HHA</td>
                    <td>Japanese</td>
                    <td>852-563-693</td>
                    <td className="sm-btn text-end pe-2">
                       <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>6325</td>
                    <td>Smith</td>
                    <td>Robert</td>
                    <td>Thomas Edward</td>
                    <td>11/22/2000</td>
                    <td>PA</td>
                    <td>English</td>
                    <td>125-563-693</td>
                    <td className="sm-btn text-end pe-2">
                       <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>5287</td>
                    <td>Johnson</td>
                    <td>Dainel</td>
                    <td>Charles Thomas</td>
                    <td>11/24/2000</td>
                    <td>HHA</td>
                    <td>Japanese</td>
                    <td>852-563-693</td>
                    <td className="sm-btn text-end pe-2">
                       <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                    <tr>
                    <td>1245</td>
                    <td>Wilson</td>
                    <td>Charles</td>
                    <td>Joseph Daniel</td>
                    <td>8/10/1998</td>
                    <td>PA</td>
                    <td>Japanese</td>
                    <td>852-563-693</td>
                    <td className="sm-btn text-end pe-2">
                       <Link className="btn btn-primary btn-primary-new  btn-sm"   data-tooltip="View" to="/admin/survey-system/patients/caregiver-view"> <i className="ri-eye-line label-icon align-middle" /> </Link>
                    </td>
                    </tr>
                </tbody>
                </table>
            </div> 
    </>
  )
}

export default Listing
