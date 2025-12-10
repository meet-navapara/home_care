import React from 'react'

const Filter = () => {
  return (
    <>
           <div className="card mb-3 mt-3">
                <div className="card-body accordion accordion-flush sm-pad p-0 filter-block-list" id="accordionFlushExample">
                <div className="accordion-item ">
                    <div className="accordion-header" id="flush-heading1">
                    <button className="accordion-button collapsed pading-filter-heading border p-2" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1">
                        <h5 className="mb-0">Filter</h5>
                    </button>
                    </div>
                    <div id="flush-collapse1" className="accordion-collapse collapse visible" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
                    <div className="accordion-body digital-card-row">
                        <div className="row gy-1">
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">Patient ID</label>
                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">Admission ID</label>
                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">Last Name</label>
                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">First Name</label>
                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="inp-ext">Gender</label>
                            <select className="form-select form-select-sm" aria-label="Default select example">
                            <option>Select</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                            </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="inp-ext">Status</label>
                            <select className="form-select form-select-sm" aria-label="Default select example">
                            <option>Select</option>
                            <option>Active</option>
                            <option>In-Active</option>
                            </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="inp-ext">Assigned Coordinator</label>
                            <select className="form-select form-select-sm" aria-label="Default select example">
                            <option>Select</option>
                            <option>Robert</option>
                            <option>John</option>
                            </select>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">DOB</label>
                            <input className="form-control form-control-sm w-100 w-100" type="text" name="birthday"/>
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">Phone Number</label>
                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="category">Completed By</label>
                            <input type="text" className="form-control form-control-sm w-100 w-100" id="exampleFormControlInput1" />
                        </div>
                        <div className="col-xl-2 col-sm-6 mb-1">
                            <label className="mb-0" htmlFor="inp-ext">Date Completed</label>
                            <input className="form-control form-control-sm w-100 w-100" type="text" name="daterange" defaultValue="11/10/2024 - 01/15/2030" />
                        </div>
                        <div className="col-xl-auto col-sm-6">
                            <div className='pt-[18px]'>
                            <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13">Filter</button>&nbsp;&nbsp;
                            <button type="submit" className="btn btn-sm fs-13 btn-danger btn-danger-new">Reset</button>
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

export default Filter
