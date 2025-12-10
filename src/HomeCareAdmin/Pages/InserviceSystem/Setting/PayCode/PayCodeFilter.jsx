import React from 'react'

const PayCodeFilter = () => {
  return (
    <>
    <div className="card mb-2">
        <div className="card-body accordion accordion-flush sm-pad p-0 filter-block-list">
          <div className="accordion-item ">
            <div className="accordion-header" id="flush-heading1">
              <button className="accordion-button collapsed pading-filter-heading border" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse1" aria-expanded="false" aria-controls="flush-collapse1"><h5 className="mb-0">Filter</h5>
              </button>
            </div>
            <div id="flush-collapse1" className="accordion-collapse visible collapse" aria-labelledby="flush-heading2" data-bs-parent="#accordionFlushExample">
              <div className="accordion-body">
                <div className="row gy-1">
                    <div className="col-xl-2 col-sm-6 mb-1">
                        <label className="form-label mb-0">Office Name</label>
                        <select id="sempstatus" name="sempstatus" className="form-select form-select pb-[3px] pt-[3px]">
                        <option value="Active" selected> Select</option>
                        <option value="Hold">Office One</option>
                        <option value="Inactive"> Office One</option>
                        </select>
                  </div>
                   <div className="col-xl-2 col-sm-6 mb-1">
                        <label className="form-label mb-0">Employment Type</label>
                       <select id="sempstatus" name="sempstatus" className="form-select form-select pb-[3px] pt-[3px]">
                        <option value="Active" selected> Select</option>
                        <option value="Hold">PeopleCare</option>
                        <option value="Inactive"> HHA</option>
                        </select>
                  </div>
                    <div className="col-xl-2 col-sm-6 mb-1">
                        <label className="form-label mb-0">Discipline </label>
                        <select id="sempstatus" name="sempstatus" className="form-select form-select pb-[3px] pt-[3px]">
                        <option value="Active" selected> Select</option>
                        <option value="Hold">Discipline One</option>
                        <option value="Inactive">Discipline Two</option>
                        </select>
                  </div>
                  <div className="col-xl-2 col-sm-6 mb-1">
                        <label className="form-label mb-0">Pay Code</label>
                        <select id="sempstatus" name="sempstatus" className="form-select form-select pb-[3px] pt-[3px]">
                        <option value="Active" selected> Select</option>
                        <option value="Hold">Pay Code</option>
                        <option value="Inactive"> Pay Code</option>
                        </select>
                  </div>

                  <div className="col-xl-auto col-sm-6">
                    <div className="mt-3">
                      <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13 me-1"> Filter
                      </button>
                      <button type="submit" className="btn btn-sm fs-13 btn-danger btn-danger-new">Reset
                      </button>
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

export default PayCodeFilter
