import React from "react";
import Loader from "../../../../Utility/Loader/Loader";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useDispatch, useSelector } from "react-redux";
import { VisitsPastTimelyFilingExcel } from "../../../../Redux/Thunks/Admin/TimesheetThunks";

const exportToCSV = (
  data,
  filename = `visits-past-timely-filing-${moment().format(
    "MM-DD-YYYY-HH-mm"
  )}.csv`
) => {
  const headers = [
    "Visit Date",
    "Admission ID",
    "Patient Name",
    "Caregiver Code",
    "Caregiver Name",
    "Contract",
    "Timely Filing",
    "Timely Filing Date",
  ];

  const csvRows = [
    headers.join(","),
    ...data.map((item) =>
      [
        `${DateFromISOString(item.VisitDate)}`,
        item.AdmissionID,
        `"${item.PatientName}"`,
        item.CaregiverCode,
        `"${item.CaregiverName}"`,
        item.Contract,
        item.TF,
        item.TimelyFilingDate
          ? `${DateFromISOString(item.TimelyFilingDate)}`
          : "",
      ].join(",")
    ),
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

export default function TimesheetVisitsPastTimelyFiling({
  pastVisits,
  loading,
  pastTimelyFiling,
}) {
  const dispatch = useDispatch();
  const handlePageChange = (newPage) => {
    pastTimelyFiling(newPage);
  };

    const exportToExcelLoader = useSelector(
      (state) => state?.apiStatus?.loading?.VisitsPastTimelyFilingExcel
    );
  
    const exportToExcel = () => {
      dispatch(VisitsPastTimelyFilingExcel({ buttonKey: "VisitsPastTimelyFilingExcel" }));
    };

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate ">
        <div className="card-header card-header-title">
          <div className="row items-center">
            <div className="col">
              <h4 className="mb-0  text-theme-red fw-600">
                Visits Past Timely Filing
              </h4>
            </div>
            <div className="col-auto">
              <button
                className="btn btn-success btn-success-new shadow  btn-xs btn-padding"
                 onClick={() => exportToExcel()}
                disabled={pastVisits?.data?.length === 0||exportToExcelLoader}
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
        <div className="card-body  flex flex-col justify-between">
          {loading?.VisitsPastTimelyFiling ? (
            <div className="relative h-[300px]">
              <Loader />
            </div>
          ) : (
            <div className="max-h-[300px] overflow-x-auto">
              <table className="table  table-striped table-bordered table-responsive-sm table-sm ">
                <thead className="table-light">
                  <tr className="bg-green">
                    <th className="text-nowrap">Visit Date </th>
                    <th className="text-nowrap">Admission ID</th>
                    <th className="text-nowrap">Patient Name</th>
                    <th className="text-nowrap">Caregiver Code</th>
                    <th className="text-nowrap">Caregiver Name</th>
                    <th className="text-nowrap ">Contract</th>
                    <th>TF</th>
                    <th>TF Date</th>
                  </tr>
                </thead>
                <tbody>
                  {pastVisits?.data?.length > 0 ? (
                    pastVisits?.data?.map((item, index) => {
                      return (
                        <tr key={index}>
                          <td className="text-nowrap">
                            {DateFromISOString(item.VisitDate)}
                          </td>
                          <td className="text-center">{item.AdmissionID} </td>
                          <td>{item.PatientName}</td>
                          <td className="text-center">{item.CaregiverCode}</td>
                          <td>{item.CaregiverName}</td>
                          <td>{item.Contract}</td>
                          <td className="text-center">{item.TF}</td>
                          <td className="text-center">
                            {DateFromISOString(item.TimelyFilingDate)}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <NoDataFound colSpan={8} />
                  )}
                </tbody>
              </table>
            </div>
          )}
          <Pagination
            handlePageChange={handlePageChange}
            listingData={pastVisits?.data}
            totalResults={pastVisits?.total}
            totalPages={pastVisits?.totalPages}
            currentPage={pastVisits?.currentPage}
          />
        </div>
      </div>
    </div>
  );
}
