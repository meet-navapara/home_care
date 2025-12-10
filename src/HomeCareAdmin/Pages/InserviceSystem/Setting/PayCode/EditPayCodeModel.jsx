import React from 'react'
import { Link } from 'react-router-dom'

const EditPayCodeModel = () => {
  return (
    <>
        <div className="modal fade" id="EditPayCode" tabIndex={-1} aria-labelledby="exampleModalLabel">
        <div className="modal-dialog modal-md">
          <div className="modal-content">
            <div className="modal-header pt-2 pb-2">
              <h1 className="modal-title fs-4 fw-medium">Edit Pay Code</h1>
              <button
                type="button" className="btn-close" data-bs-dismiss="modal"
                aria-label="Close"/>
            </div>
            <div className="modal-body pb-0">
                <div className="row">
                    <div className="col-lg-4 self-center">
                        <label className="form-label mb-0 text-dark ft-14"> Office Name
                            <span className="text-danger">*</span></label>
                    </div>
                    <div className="col-lg-8">
                        <select name="bundlecreditedhours"  
                            className="form-select form-select ">
                            <option value={0} selected="selected">Select </option>
                            <option value="15647"> Nassau (CDPAP NPI)</option>
                            <option value="11881"> Nassau (CDPAP)</option>
                            <option value="11877"> Nassau (LHCSA)</option>
                        </select>
                    </div>
                </div>
                <div className="row mt-3 bg-light py-2">
                    <div className="col-lg-4 self-center">
                        <label className="form-label mb-0 text-dark ft-14"> Employment Type
                            <span className="text-danger">*</span></label>
                    </div>
                    <div className="col-lg-8">
                        <select name="bundlecreditedhours"  
                            className="form-select form-select">
                            <option value={0} selected="selected">Select </option>
                            <option value="15647"> HHA</option>
                            <option value="11881"> PeopleCare</option>
                            <option value="11877">Homecare</option>
                        </select>
                    </div>
                </div>
                <div className="row mt-3">
                    <div className="col-lg-4 self-center">
                        <label className="form-label mb-0 text-dark ft-14"> Discipline to Pay
                            <span className="text-danger">*</span></label>
                    </div>
                    <div className="col-lg-8">
                        <select name="bundlecreditedhours"  
                            className="form-select form-select">
                            <option value={0} selected="selected">Select </option>
                            <option value="15647"> PCA</option>
                            <option value="11881"> HHA</option>
                            <option value="11877"> LPN</option>
                        </select>
                    </div>
                </div>
                <div className="row mt-3 bg-light py-2">
                     <div className="col-lg-4 self-center">
                        <label className="form-label mb-0 text-dark ft-14">Pay Code
                            <span className="text-danger">*</span></label>
                    </div>
                    <div className="col-lg-8">
                        <select name="bundlecreditedhours"  
                            className="form-select form-select">
                            <option value={0} selected="selected">Select </option>
                            <option value="15647">AUTO PA</option>
                            <option value="11881"> AUTO PeopleCare</option>
                            <option value="11877">AUTO Homecare</option>
                        </select>
                    </div>
                </div>
            </div>
                <div className="hstack mt-4 gap-2 justify-content-end bg-light py-2 px-3">
                <Link type="button" className="btn btn-danger btn-danger-new btn-padding"
                    data-bs-dismiss="modal">
                    <i className="ri-close-line align-bottom"></i>Close
                </Link>
                <Link type="submit" className="btn btn-primary btn-primary-new btn-padding">
                    <i className="ri-save-line"></i> Save
                </Link>
                </div>
          </div>
        </div>
      </div> 
    </>
  )
}

export default EditPayCodeModel
