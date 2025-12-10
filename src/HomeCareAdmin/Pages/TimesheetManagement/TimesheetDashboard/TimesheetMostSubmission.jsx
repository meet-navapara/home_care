import React from "react";
import PropTypes from "prop-types";
import Loader from "../../../../Utility/Loader/Loader";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { useDispatch, useSelector } from "react-redux";
import { TimeSheetCaregiversMostExcel } from "../../../../Redux/Thunks/Admin/TimesheetThunks";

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

export default function TimesheetMostSubmission({
  mostCaregiver,
  loading,
  timeSheetCaregiversMost,
}) {
  const dispatch = useDispatch();
  const handlePageChange = (newPage) => {
    timeSheetCaregiversMost(newPage);
  };
  const exportToExcelLoader = useSelector(
    (state) => state?.apiStatus?.loading?.mostCaregiverExcel
  );

  const exportToExcel = () => {
    dispatch(TimeSheetCaregiversMostExcel({ buttonKey: "mostCaregiverExcel" }));
  };

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header card-header-title">
          <div className="row items-center">
            <div className="col">
              <h4 className="mb-0 text-theme-red fw-600">
                Caregivers with the Most Timesheet Submissions
              </h4>
            </div>
            <div className="col-auto">
              <button
                className="btn btn-success btn-success-new shadow btn-xs btn-padding"
                onClick={() => exportToExcel()}
                disabled={
                  mostCaregiver?.data?.length === 0 || exportToExcelLoader
                }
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
        <div className="card-body flex flex-col justify-between ">
          <div className="max-h-[300px] overflow-x-auto">
            <table className="table  table-striped table-bordered table-responsive-sm table-sm ">
              <thead className="table-light">
                <tr className="bg-green">
                  <th>Caregiver Name</th>
                  <th className="text-center">Caregiver Code</th>
                  <th className="text-center">Submissions</th>
                </tr>
              </thead>
              <tbody>
                {loading?.TimeSheetCaregiversMost ? (
                  <Loader />
                ) : mostCaregiver?.data?.length > 0 ? (
                  mostCaregiver?.data?.map((item, index) => {
                    const classes = [
                      "timesheet-discipline-green",
                      "timesheet-discipline-warning",
                      "timesheet-discipline-danger",
                      "timesheet-discipline-info",
                    ];
                    return (
                      <tr
                        key={index}
                        className={classes[index % classes.length]}
                      >
                        <td className="py-2 fw-medium">
                          <i className="ri-checkbox-blank-circle-fill text-success align-middle me-2" />
                          {item.CaregiverName}
                        </td>
                        <td className="text-center py-2 text-muted">
                          {item.CaregiverCode}
                        </td>
                        <td className="text-center py-2 text-muted">
                          {item.counter}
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
            listingData={mostCaregiver?.data}
            totalResults={mostCaregiver?.total}
            totalPages={mostCaregiver?.totalPages}
            currentPage={mostCaregiver?.currentPage}
          />
        </div>
      </div>
    </div>
  );
}

TimesheetMostSubmission.propTypes = {
  mostCaregiver: PropTypes.arrayOf(
    PropTypes.shape({
      CaregiverName: PropTypes.string.isRequired,
      CaregiverCode: PropTypes.string.isRequired,
      counter: PropTypes.number.isRequired,
    })
  ),
  loading: PropTypes.shape({
    TimeSheetCaregiversMost: PropTypes.bool,
  }),
};
