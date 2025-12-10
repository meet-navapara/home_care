import React from "react";

import UseTitle from "../../../../Utility/UseTitle/UseTitle";




export default function HRApproval() {
    return (
        <> 
        <UseTitle formattedTitle="HR Approval | Recruiting Onboarding System" /> 
            <div className="main-content">
                <div className="page-content pb-[35px]" >
                    {/*main contanet start*/}
                    <div className="container-fluid">
                    <div className="card mb-2 mt-3">
                        <div className="card-body accordion accordion-flush sm-pad p-0 filter-block-list" id="accordionFlushExample">
                        <div className="accordion-item ">
                            <div className="accordion-header" id="flush-heading1">
                            <button className="accordion-button collapsed pading-filter-heading border p-2" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1">
                                <h5 className="mb-0">Filter</h5>
                            </button>
                            </div>
                            <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                            <div className="accordion-body">
                                <div className="row gy-1">
                                <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Select HR</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                    <option selected>Select</option>
                                    <option>George Washington</option>
                                    <option>Michael Jones</option>
                                    <option>Robert Brown</option>
                                    <option>Mary Johnson</option>
                                    </select>
                                </div>
                                <div className="col-xl-2 col-sm-6 mb-1">
                                    <label className="mb-0" htmlFor="inp-ext">Reassign All Charts To</label>
                                    <select className="form-select form-select-sm" aria-label="Default select example">
                                    <option>Select</option>
                                    <option>George Washington</option>
                                    <option>Michael Jones</option>
                                    <option>Robert Brown</option>
                                    <option>Mary Johnson</option>
                                    </select>
                                </div>
                                <div className="col-xl-auto col-sm-6">
                                    <div className="pt-4">
                                    <button type="submit" className="btn btn-sm fs-13 btn-success btn-success-new">Confirm and Reassign</button>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>
                        </div>
                        </div>
                    </div>
                    {/* search filter end */}
                    <div className="row">
                        <div className="col-xl-12">
                        <div className="card mb-2 h-inherit">
                            <div className="card-body  p-2">
                            <div className="table-responsive">
                                <table className="table table-striped table-bordered table-responsive-sm table-sm">
                                <thead className="table-light">
                                    <tr className="bg-green">
                                    <th>ID</th>
                                    <th>Type </th>
                                    <th>Name </th>
                                    <th>Phone</th>
                                    <th>Location </th>
                                    <th>Recruiter</th>
                                    <th>Onboarder</th>
                                    <th>HR</th>
                                    <th className="w-90 text-center width-action-block">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                    <td>1234556</td>
                                    <td>Applicant</td>
                                    <td>Michael Jones</td>
                                    <td>(555) 234-5678</td>
                                    <td>Brooklyn</td>
                                    <td>Robert Brown</td>
                                    <td>Patricia Williams</td>
                                    <td>Mary Johnson</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>8524556</td>
                                    <td>Applicant</td>
                                    <td>Patricia Thomas</td>
                                    <td>(555) 123-4567</td>
                                    <td>New York</td>
                                    <td>Taylor White</td>
                                    <td>James Smith</td>
                                    <td>Linda Anderson</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>9634556</td>
                                    <td>Applicant</td>
                                    <td>Mary Johnson</td>
                                    <td>(555) 123-9635</td>
                                    <td>California</td>
                                    <td>James Smith</td>
                                    <td>Denzel Brown</td>
                                    <td>Michael Davis</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>2536556</td>
                                    <td>Applicant</td>
                                    <td>Charles Garcia</td>
                                    <td>(528) 528-9635</td>
                                    <td>Alaska</td>
                                    <td>Paul Anderson</td>
                                    <td>Andrew Thomas</td>
                                    <td>Joshua Taylor</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>6356556</td>
                                    <td>Applicant</td>
                                    <td>Kenneth Moore</td>
                                    <td>(528) 852-7589</td>
                                    <td>Colorado</td>
                                    <td>Kevin Jackson</td>
                                    <td>Brian White</td>
                                    <td>George Harris</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>2563556</td>
                                    <td>Applicant</td>
                                    <td>Donald Perez</td>
                                    <td>(631) 758-7589</td>
                                    <td>Arizona</td>
                                    <td>Timothy Clark</td>
                                    <td>Ronald Lewis</td>
                                    <td>Edward Young</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>1234556</td>
                                    <td>Applicant</td>
                                    <td>Michael Jones</td>
                                    <td>(555) 234-5678</td>
                                    <td>Brooklyn</td>
                                    <td>Robert Brown</td>
                                    <td>Patricia Williams</td>
                                    <td>Mary Johnson</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>8524556</td>
                                    <td>Applicant</td>
                                    <td>Patricia Thomas</td>
                                    <td>(555) 123-4567</td>
                                    <td>New York</td>
                                    <td>Taylor White</td>
                                    <td>James Smith</td>
                                    <td>Linda Anderson</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>9634556</td>
                                    <td>Applicant</td>
                                    <td>Mary Johnson</td>
                                    <td>(555) 123-9635</td>
                                    <td>California</td>
                                    <td>James Smith</td>
                                    <td>Denzel Brown</td>
                                    <td>Michael Davis</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                    <tr>
                                    <td>2536556</td>
                                    <td>Applicant</td>
                                    <td>Charles Garcia</td>
                                    <td>(528) 528-9635</td>
                                    <td>Alaska</td>
                                    <td>Paul Anderson</td>
                                    <td>Andrew Thomas</td>
                                    <td>Joshua Taylor</td>
                                    <td className="sm-btn text-end">
                                        <button type="button" className="btn btn-success btn-success-new  btn-sm me-1"  data-tooltip="Approve"><i className="ri-check-line label-icon align-middle" /></button>
                                        <button type="button" className="btn btn-danger btn-danger-new  btn-sm"  data-tooltip="Deny"><i className="ri-close-line label-icon align-middle" /></button>
                                    </td>
                                    </tr>
                                </tbody>
                                </table>
                            </div>
                            </div>
                        </div>
                        </div>
                    </div>
                    {/* <Pagination /> */}
                    {/* container-fluid */}
                    </div>
                </div>
                {/* End Page-content */}
                </div>

        </>
    )
}