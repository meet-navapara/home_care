import React from 'react'

const InserviceMetrics = () => {
  return (
    <div>
        <div className="row mt-3">
      <div className="col-12">
        <div className="card-body p-0">
          <div className="row row-cols-xxl-3 row-cols-md-2 row-cols-1 g-2">
            <div className="col">
              <div className="card card-animate bg-success-new mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className="fw-medium text-white text-truncate mb-0">
                        Caregivers with Incomplete Tests
                      </h4>
                    </div>
                  </div>
                  <div className="col">
                    <div className="d-flex align-items-end justify-content-between mt-4 ">
                      <div>
                        <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                          <span data-target>2119</span>
                        </h4>
                      </div>
                      <div className="avatar-sm flex-shrink-0">
                        <span className="avatar-title bg-white  rounded fs-3">
                          <i className="bx bx-add-to-queue text-dark" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
             <div className="col">
              <div className="card card-animate bg-info mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className="fw-medium text-white text-truncate mb-0">
                        Caregivers with Completed Bundle
                      </h4>
                    </div>
                  </div>
                  <div className="col">
                    <div className="d-flex align-items-end justify-content-between mt-4 ">
                      <div>
                        <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                          <span data-target>2954</span>
                        </h4>
                      </div>
                      <div className="avatar-sm flex-shrink-0">
                        <span className="avatar-title bg-white  rounded fs-3">
                          <i className="bx bx-add-to-queue text-dark" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card card-animate bg-primary-new mb-3">
                <div className="card-body">
                  <div className="d-flex align-items-center">
                    <div className="flex-grow-1 overflow-hidden">
                      <h4 className="fw-medium text-white text-truncate mb-0">
                        Caregivers Who Took Tests Today
                      </h4>
                    </div>
                  </div>
                  <div className="col">
                    <div className="d-flex align-items-end justify-content-between mt-4 ">
                      <div>
                        <h4 className="fs-22 fw-semibold ff-secondary text-white mb-4">
                          <span data-target>3</span>
                        </h4>
                      </div>
                      <div className="avatar-sm flex-shrink-0">
                        <span className="avatar-title bg-white  rounded fs-3">
                          <i className="bx bx-add-to-queue text-dark" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  )
}

export default InserviceMetrics
