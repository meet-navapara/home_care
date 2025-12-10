import React from "react";
import moment from "moment";
import { DateTimeFromISOString } from "../../../../Utility/DateTimeFromISOString/DateTimeFromISOString";

// ReviewNotes:- P2 - Move this to common Component
export default function ViewModal({ data }) {
  return (
    <div
      className="modal fade zoomIn chatbox-modal"
      id="view-sms-audit-modal"
      tabIndex={-1}
      aria-labelledby="createFolderModalLabel"
      aria-hidden="true"
      data-bs-backdrop="static"
      data-bs-keyboard="false"
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content border-0">
          <div className="modal-header p-3 bg-success-subtle brn-bg">
            <h5 className="modal-title" id="#">
              View Log
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              id="send-selected-btn-close"
              aria-label="Close"
            />
          </div>

          <div className="modal-body p-3">
            <div className="row">
              <div
                className={`col-lg-12 ${
                  data?.length > 10 ? "h-[50vh] " : ""
                } overflow-y-scroll mb-3`}
              >
                <table className=" w-full text-sm text-left rtl:text-right text-gray-500 ">
                  <thead className="text-[10px] bg-gray-100 ">
                    <tr>
                      <th className="p-1">Provider</th>
                      <th className="p-1">OrganizationName</th>
                      <th className="p-1">Module</th>
                      <th className="p-1">Date</th>
                      {/* <th className="p-1">SMS Count</th> */}
                      <th className="p-1">Cost</th>
                    </tr>
                  </thead>

                  <tbody className="text-[10px]">
                    {data?.map((item, i) => {
                      return (
                        <tr
                          key={i}
                          className="even:bg-white even:dark:bg-gray-100 odd:bg-white odd:dark:bg-white border-b dark:border-gray-300 border-gray-200"
                        >
                          <td className="p-1">{item?.Provider}</td>
                          <td className="p-1">{item?.OrganizationName}</td>
                          <td className="p-1">{item?.Module}</td>
                          <td className="p-1">
                            {DateTimeFromISOString(item?.Date)}
                          </td>
                          {/* <td className="p-1">{item?.smsCount}</td> */}
                          <td className="p-1">${item?.Cost}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
