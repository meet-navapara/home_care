/* eslint-disable react/prop-types */
import { useDispatch, useSelector } from "react-redux";
import Loader from "../../../../Utility/Loader/Loader";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { CaregiversIncompleteExcel } from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";


export default function CaregiverIncompleteTimesheet({
  incompleteCaregiver,
  loading,
  caregiversIncomplete,
}) {
  const dispatch = useDispatch();
  const handlePageChange = (newPage) => {
    caregiversIncomplete(newPage);
  };

  const exportToExcelLoader = useSelector(
    (state) => state?.apiStatus?.loading?.caregivers_incomplete
  );

  const exportToExcel = () => {
    dispatch(CaregiversIncompleteExcel({ buttonKey: "caregivers_incomplete" }));
  };
  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate ">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col">
              <h4 className="mb-0  text-theme-red fw-600">
                Caregivers with the Most Incomplete Timesheets
              </h4>
            </div>
            <div className="col-auto">
              <button
                onClick={() => exportToExcel()}
                className="btn btn-success btn-success-new shadow  btn-xs btn-padding "
                disabled={
                  incompleteCaregiver?.data?.length === 0 || exportToExcelLoader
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
        <div className="card-body flex flex-col justify-between">
          <div className="max-h-[300px] overflow-x-auto">
            <table className="table  table-striped table-bordered table-responsive-sm table-sm ">
              <thead className="table-light table-striped">
                <tr className="">
                  <th>Caregiver Name</th>
                  <th className="text-center">Caregiver Code</th>
                  <th className="text-center">Incomplete</th>
                </tr>
              </thead>
              <tbody>
                {loading?.CaregiversIncomplete ? (
                  <Loader />
                ) : incompleteCaregiver?.data?.length>0?(
                  incompleteCaregiver?.data?.map((item, index) => {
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
                ):<NoDataFound colSpan={3} content={"No Data Found"} />}
              </tbody>
            </table>
          </div>
          <Pagination
            handlePageChange={handlePageChange}
            listingData={incompleteCaregiver?.data}
            totalResults={incompleteCaregiver?.total}
            totalPages={incompleteCaregiver?.totalPages}
            currentPage={incompleteCaregiver?.currentPage}
          />
        </div>
      </div>
    </div>
  );
}
