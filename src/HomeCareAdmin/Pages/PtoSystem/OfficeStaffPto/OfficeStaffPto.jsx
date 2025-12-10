import React from "react";
import NavTop from "../NavTop/NavTop";
import Filter from "../Filter/Filter";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";

export default function OfficeStaffPto() {
  return (
    <>
      <UseTitle formattedTitle="Office Staff PTO | PTO System" />

      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-3">
              <div className="row breadcrumbs-top my-3">
                <div className="col-auto">
                  <span className="bg-[#e7683a] px-[7px]">&nbsp;</span>&nbsp;
                  &nbsp;Approved
                </div>
                <div className="col-auto">
                  <span className="bg-[#ff0080] px-[7px]">&nbsp;</span>&nbsp;
                  &nbsp;Pending
                </div>
              </div>

              <Filter />

              {/*calendar conotent start*/}
              <div className="card mt-2">
                <div className="card-body p-0 caregiver-calendar">
                  <div id="fc-event-colors" className="admin-calendar" />
                </div>
              </div>
              {/* container-fluid */}
            </div>
          </div>
          {/* End Page-content */}
        </div>
        {/* end main content*/}
      </div>
    </>
  );
}
