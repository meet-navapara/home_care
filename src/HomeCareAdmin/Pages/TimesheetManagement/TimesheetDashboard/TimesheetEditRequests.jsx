import React, { useState } from "react";
import Loader from "../../../../Utility/Loader/Loader";
import { format } from "date-fns";
import TimesheetApprovedReq from "../TimesheetDigitalSystem/TimesheetApprovedReq";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useDispatch, useSelector } from "react-redux";
import {
  GetRequestEditTemplates,
  TimesheetEditReqExcel,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";

const exportToCSV = (
  data,
  filename = `timesheet-edit-requests-${moment().format(
    "MM-DD-YYYY-HH-mm"
  )}.csv`
) => {
  const headers = [
    "Patient",
    "Caregiver",
    "Visit Date",
    "Scheduled",
    "Office",
    "IVR In	",
    "Approve",
  ];

  const csvRows = [
    headers.join(","), // Add headers like: ["Patient", "Caregiver", "Visit Date", "Duration", "IVR Call In", "Status"]
    ...data.map((item) => {
      const startTime = TimeFromISOString(item.ScheduledStartTime);
      const endTime = TimeFromISOString(item.ScheduledEndTime);
      const scheduled = `${startTime} - ${endTime}`;

      let status = "";
      if (item.IVRCallInRequested == 1 || item.IVRCallOutRequested == 1) {
        status = "Request Approve";
      } else if (
        item.IVRCallInRequested == 2 ||
        item.IVRCallOutRequested == 2
      ) {
        status = "Approved";
      } else if (
        item.IVRCallInRequested == 3 ||
        item.IVRCallOutRequested == 3
      ) {
        status = "Rejected";
      }

      return [
        item.PatientName,
        item.CaregiverName,
        `${DateFromISOString(item.VisitDate)}`,
        `${scheduled} min`, // OR format time range as needed
        item.OfficeName,
        item.IVRCallInRequested ? "Yes" : "No",
        status,
      ].join(",");
    }),
  ];

  const blob = new Blob([csvRows.join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function TimesheetEditRequests({
  data,
  loading,
  editRequestData,
}) {
  const dispatch = useDispatch();
  const exportToExcelLoader = useSelector(
    (state) => state?.apiStatus?.loading?.[`export-timesheet-edit-requests`]
  );
  const [sendData, setSendData] = useState("");
console.log("loading", loading,exportToExcelLoader);
  const handleApprove = (visit) => {
    setSendData(visit);
    // dispatch API / update state
  };
  const getEditRequestTemplates = async () => {
    await dispatch(GetRequestEditTemplates()).unwrap();
  };

  const handlePageChange = (newPage) => {
    editRequestData(newPage);
  };

  const exportToExcel = () => {
    dispatch(
      TimesheetEditReqExcel({
        buttonKey: "export-timesheet-edit-requests",
      })
    );
  };

  let TimesheetEditRequestsData = data?.data?.map((visit, index) => {
    return (
      <tr key={index + 1} className="hover:bg-gray-50">
        <td className="p-2 border">{visit.PatientName}</td>
        <td className="p-2 border">{visit.CaregiverName}</td>
        <td className="p-2 border">{DateFromISOString(visit.VisitDate)}</td>
        <td className="p-2 border">
          {TimeFromISOString(visit.ScheduledStartTime)} -{" "}
          {TimeFromISOString(visit.ScheduledEndTime)}
        </td>

        <td className="p-2 border">{visit.OfficeName}</td>
        <td className="p-2 border">
          {visit.IVRCallInRequested ? "Yes" : "No"}
        </td>
        <td className="p-2 border">
          {visit.IVRCallOutRequested ? "Yes" : "No"}
        </td>
        <td className="p-2 border">
          <div className="flex pb-1 gap-1 items-center">
            {visit.IVRCallInRequested == 1 ? (
              <>
                <button
                  className="btn btn-success text-nowrap btn-sm"
                  data-bs-toggle="modal"
                  data-bs-target="#approve-request-modal"
                  onClick={() => {
                    handleApprove({
                      ...visit,
                      IVRCallInRequestedReason: true,
                      IVRCallOutRequestedReason: false,
                    });
                    getEditRequestTemplates();
                  }}
                >
                  Approve IVR Call In
                </button>
                {visit?.IVRCallInRequestedReason && (
                  <span>
                    <i
                      className="ri-eye-line text-[15px] bg-gray-300 p-1 h-[20px] w-[20px] rounded text-[#000] cursor-pointer"
                      data-tooltip={"Note: " + visit?.IVRCallInRequestedReason}
                    ></i>
                  </span>
                )}
              </>
            ) : visit.IVRCallInRequested == 2 ? (
              <span className="px-2 py-1 rounded text-white text-[10px] !flex items-center bg-[#008001]">
                Call In Approved
              </span>
            ) : visit.IVRCallInRequested == 3 ? (
              <span className="px-2 py-1 rounded text-white text-[10px] !flex items-center bg-red-500">
                Call In Rejected
              </span>
            ) : (
              ""
            )}
          </div>
          <div className="flex gap-1 items-center">
            {visit.IVRCallOutRequested == 1 ? (
              <>
                <button
                  className="btn btn-success btn-sm"
                  data-bs-toggle="modal"
                  data-bs-target="#approve-request-modal"
                  onClick={() => {
                    handleApprove({
                      ...visit,
                      IVRCallOutRequestedReason: true,
                      IVRCallInRequestedReason: false,
                    });
                    getEditRequestTemplates();
                  }}
                >
                  Approve IVR Call Out
                </button>
                {visit?.IVRCallOutRequestedReason && (
                  <span>
                    <i
                      className="ri-eye-line text-[15px] bg-gray-300 p-1 h-[20px] w-[20px] rounded text-[#000] cursor-pointer"
                      data-tooltip={"Note: " + item?.IVRCallOutRequestedReason}
                    ></i>
                  </span>
                )}
              </>
            ) : visit.IVRCallOutRequested == 2 ? (
              <span className="px-2 py-1 rounded text-white text-[10px] !flex items-center bg-[#008001]">
                Call Out Approved
              </span>
            ) : visit.IVRCallOutRequested == 3 ? (
              <span className="px-2 py-1 rounded text-white text-[10px] !flex items-center bg-red-500">
                Call Out Rejected
              </span>
            ) : (
              ""
            )}
          </div>
        </td>
      </tr>
    );
  });

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate ">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col">
              <h4 className="mb-0  text-theme-red fw-600">
                Timesheet Edit Requests
              </h4>
            </div>
            <div className="col-auto">
              <button
                className="btn btn-success btn-success-new shadow  btn-xs btn-padding"
                onClick={() => exportToExcel()}
                disabled={data?.data?.length === 0 || exportToExcelLoader}
              >
                {exportToExcelLoader ? (
                  <span
                    className="spinner-border spinner-border-sm"
                    role="status"
                    aria-hidden="true"
                  ></span>
                ) : (
                  ""
                )}{" "}
                Export
              </button>
            </div>
          </div>
        </div>
        <div className="card-body flex flex-col justify-between">
          <div className=" max-h-[300px] overflow-auto">
            <table className="table table-striped table-bordered table-responsive-sm table-sm">
              <thead className="table-light">
                <tr className="bg-green">
                  <th className="p-2 border">Patient</th>
                  <th className="p-2 border">Caregiver</th>
                  <th className="p-2 border">Visit Date</th>
                  <th className="p-2 border">Scheduled</th>

                  <th className="p-2 border">Office</th>
                  <th className="p-2 border">IVR In</th>
                  <th className="p-2 border">IVR out</th>
                  <th className="p-2 border">Approve</th>
                </tr>
              </thead>
              <tbody>
                {loading?.TimesheetEditReq ? (
                  <Loader />
                ) : data?.data?.length > 0 ? (
                  TimesheetEditRequestsData
                ) : (
                  <NoDataFound colSpan={7} />
                )}
              </tbody>
            </table>
          </div>
          <Pagination
            handlePageChange={handlePageChange}
            listingData={data?.data}
            totalResults={data?.total}
            totalPages={data?.totalPages}
            currentPage={data?.currentPage}
          />
        </div>
      </div>
      <TimesheetApprovedReq
        timesheetListFunc={editRequestData}
        sendData={sendData}
      />
    </div>
  );
}
