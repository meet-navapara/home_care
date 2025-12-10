import React from 'react'

const Filter = () => {
  return (
    <>
      <div className="card mt-3">
        <div className="card-body accordion accordion-flush p-0" id="accordionFlushExample">
          <div className="accordion-item">
            <div className="accordion-header" id="flush-heading1">
              <button className="accordion-button collapsed pading-filter-heading border" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1">
                Filter
              </button>
            </div>
            <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
              <div className="accordion-body">
                <div className="row gy-2 align-items-center">
                  <div className="col-xxl-2 col-md-6">
                    <div>
                      <label htmlFor="basiInput" className="form-label mb-0">User Email</label>
                      <input type="text" className="form-control form-control-sm w-100 w-100" id="basiInput" placeholder="User Email" />
                    </div>
                  </div>
                  <div className="col-xxl-2 col-md-6">
                    <div>
                      <label htmlFor="basiInput" className="form-label mb-0">First Name</label>
                      <input type="text" className="form-control form-control-sm w-100 w-100" id="basiInput" />
                    </div>
                  </div>
                  <div className="col-xxl-2 col-md-6">
                    <div>
                      <label htmlFor="basiInput" className="form-label mb-0">Last Name</label>
                      <input type="text" className="form-control form-control-sm w-100 w-100" id="basiInput" />
                    </div>
                  </div>
                  <div className="col-xxl-2 col-md-6">
                    <div className="form-select-new">
                      <label htmlFor ="true" className="form-label mb-0">Status</label>
                      <select className="form-select form-select-sm" aria-label="Default select example">
                        <option selected>Select Status</option>
                        <option value={1}>Active</option>
                        <option value={2}>Terminated</option>
                        <option value={3}>On Hold</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-xxl-2 col-md-6">
                    <div className="mt-3">
                      <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13">Filter</button>&nbsp;&nbsp;
                      <button type="submit" className="btn btn-danger btn-danger-new btn-sm fs-13">Reset</button>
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
