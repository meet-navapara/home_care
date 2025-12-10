import React from "react";

import { Link, useLocation } from "react-router-dom";
import AddAgencyForm from "./AddAgencyForm/AddAgencyForm";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function AddAgency() {
  const location = useLocation();
  let prevPath = location.state?.previousPath;
  return (
    <div>
    <UseTitle formattedTitle="Add Agency" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row mt-2">
              <div className="col-auto">
                <h3 className="text-[1.2671875rem] text-[#495057] font-[500]">
                  Add Agency
                </h3>
              </div>
              <div className="col-auto flex gap-1 ms-auto">
                <Link
                  className="ft-13 btn btn-danger btn-danger-new btn-padding"
                  to={prevPath || "/agency/maintenance"}
                >
                  Back to Maintenance
                </Link>
              </div>
            </div>
            {/*Add agency tab start*/}
            <div className="mt-3 add-agency-outer">
              <div
                className="tab-content bg-white addAgencyTabContent p-3"
                id="myTabContent"
              >
                {/*agency content*/}
                <div
                  className="tab-pane fade  show active"
                  id="agency-tab-pane"
                  role="tabpanel"
                  aria-labelledby="agency-tab"
                  tabIndex={0}
                >
                  <h3 className="mt-2 ft-w600 heading-api-title text-dark ft-18">
                    Agency Details
                  </h3>

                  <AddAgencyForm />

                  {/*tabs start*/}
                </div>
              </div>
            </div>
          </div>
          {/* search filter end */}
        </div>
      </div>
    </div>
  );
}
