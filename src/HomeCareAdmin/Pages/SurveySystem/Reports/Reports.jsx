import React from 'react'
import TopNavBar from '../TopNavBar'
import Listing from './Listing'
import UseTitle from '../../../../Utility/UseTitle/UseTitle';
// import Footer from '../../../Footer'

const Reports = () => {
  return (
    <>
    <UseTitle formattedTitle="Reports | Survey System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-3">
              <div className="col-xl-12">
                <div className="card">
                  <div className="card-header bg-info bg-info-new py-2">
                    <h3 className="card-title text-white mb-0 fs-18">
                      Patients Rating under 3 star
                    </h3>
                  </div>
                  <div className="card-body">
                    <Listing />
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

export default Reports
