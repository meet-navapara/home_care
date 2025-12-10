
import React from 'react'
import IncidentTrackingNavbar from './IncidentTrackingNavbar'
import UseTitle from '../../../Utility/UseTitle/UseTitle'

export default function IncidenetTrackingSetup() {
    return (
        <>
<UseTitle formattedTitle="Setup | Incident Tracking" />
            <div className="main-content">
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="row mt-12">
                            <div className="col-xl-7 mx-auto">
                                <div className="card mb-2 h-inherit">
                                    <div className="card-body mt-10 p-4"> 
                                        <div className="row align-items-end justify-content-center">
                                            <div className="col-12">
                                                <h5 className="mb-2 text-dark">Incident Form </h5>
                                            </div>
                                            <div className="col-xl-5  col-sm-6  form-select-new">
                                                <label className="mb-0">Form to Be Used </label>
                                                <select className="form-select form-select-sm" aria-label="Default select example">
                                                    <option selected>Select </option>
                                                    <option value={1}>Form A</option>
                                                    <option value={2}>Form B</option>
                                                    <option value={3}>Form C</option>
                                                    <option value={4}>Form D</option>
                                                </select>
                                            </div>
                                            <div className="col-xl-5  col-sm-6  form-select-new">
                                                <label className="mb-1 d-block">Would you like form to be faxed to MLTC </label>
                                                <div className="btn-group btn-group-sm yes-no" role="group" aria-label="Basic radio toggle button group">
                                                    <input type="radio" className="btn-check" name="portal" id="btnradio1" autoComplete="on" defaultChecked />
                                                    <label className="btn btn-outline-primary mb-0" htmlFor="btnradio1">Yes</label>
                                                    <input type="radio" className="btn-check" name="portal" id="btnradio2" autoComplete="off" />
                                                    <label className="btn btn-outline-primary mb-0" htmlFor="btnradio2">No</label>
                                                </div>
                                            </div>
                                            <div className="col-xl-2  col-sm-6  form-select-new">
                                                <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13 w-100">Save</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
