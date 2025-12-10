import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { TimesheetBlastChart } from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import Loader from "../../../../Utility/Loader/Loader";
import Pagination from "../../../../Utility/Pagination/Pagination";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import moment from "moment";
const exportToCSV = (
  data,
  filename = `most-timesheet-submissions-${moment().format(
    "MM-DD-YYYY-HH-mm"
  )}.csv`
) => {
  const headers = ["Caregiver Name", "Caregiver Code", "Submissions"];
  const csvRows = [
    headers.join(","),
    ...data.map((item) =>
      [`"${item.CaregiverName}"`, item.CaregiverCode, item.counter].join(",")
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

export default function TimesheetBlast() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.notification.Timesheet_Blast_Chart);
  const loading = useSelector(
    (state) => state.notification?.loading?.TimesheetBlastChart
  );

  const timesheetGetData = (Page) => {
    dispatch(TimesheetBlastChart({ Page }));
  };

  useEffect(() => {
    timesheetGetData();
  }, []);

  const handlePageChange = (page) => {
    timesheetGetData(page);
  };

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate ">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col-auto">
              <h4 className="mb-0  text-theme-red fw-600">Timesheet Blasts </h4>
            </div>
            <div className="col-auto ms-auto">
              <button
                className="btn btn-success btn-success-new shadow btn-xs btn-padding"
                onClick={() => exportToCSV(data?.data)}
                disabled={data?.data?.length === 0}
              >
                Export
              </button>
            </div>
          </div>
        </div>
        <div className="card-body flex flex-col justify-between pt-0">
          <div className="max-h-[300px] overflow-y-auto mt-[30px]">
            <table className="table  table-striped table-bordered table-responsive-sm table-sm ">
              <thead>
                <tr>
                  <th>Caregiver Name</th>
                  <th className="text-center">Caregiver Code</th>
                  <th width="30%" className="text-center">
                    Visit Dates
                  </th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <Loader />
                ) : data?.data?.length > 0 ? (
                  data?.data?.map((visit, index) => {
                    return (
                      <tr
                        className={`${
                          index % 2 === 0 ? " timesheet-discipline-green" : ""
                        }`}
                      >
                        <td className="py-2 fw-medium">
                          <div className="flex items-center">
                            <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                            {visit.CaregiverName}
                          </div>
                        </td>
                        <td className="text-center py-2 text-muted">
                          {visit.CaregiverCode}
                        </td>
                        <td className="text-end py-2 text-muted">
                          <div className="flex gap-1 justify-end">
                            <span className="badge rounded-pill p-1 text-bg-info">
                              {DateFromISOString(visit.VisitDates?.[0])}
                            </span>
                            <span className="badge rounded-pill p-1 text-bg-info">
                              {DateFromISOString(visit.VisitDates?.[1])}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <NoDataFound colSpan={3} />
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
    </div>
  );
}
