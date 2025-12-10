import React from 'react'
import TopNavBar from '../TopNavBar'
import UseTitle from '../../../../Utility/UseTitle/UseTitle';
// import Footer from '../../../Footer'

const SurveySystemSetup = () => {
  return (
    <>
    <UseTitle formattedTitle="Setup | Survey System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-3">
              <div className="col-xl-6 mx-auto">
                <div className="card mb-2 h-inherit">
                  <div className="card-body p-4">
                    <div className="row align-items-end justify-content-center">
                      <div className="col-12">
                        <h5 className="mb-2 text-dark">Choose Form</h5>
                      </div>
                      <div className="col-xl-5  col-sm-6  form-select-new">
                        <label className="mb-0" htmlFor="category">
                          Caregiver Survey{" "}
                        </label>
                        <select className="form-select form-select-sm"
                          aria-label="Default select example">
                          <option selected>Select </option>
                          <option value={1}>Form A</option>
                          <option value={2}>Form B</option>
                          <option value={3}>Form C</option>
                          <option value={4}>Form D</option>
                        </select>
                      </div>
                      <div className="col-xl-5  col-sm-6  form-select-new">
                        <label className="mb-0" htmlFor="category"> Patient Survey</label>
                        <select className="form-select form-select-sm" aria-label="Default select example">
                          <option selected>Select </option>
                          <option value={1}>Form A</option>
                          <option value={2}>Form B</option>
                          <option value={3}>Form C</option>
                          <option value={4}>Form D</option>
                        </select>
                      </div>
                      <div className="col-xl-2  col-sm-6  form-select-new">
                        <button type="submit" className="btn btn-primary btn-primary-new btn-sm fs-13 w-100">Save</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <Footer /> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default SurveySystemSetup
