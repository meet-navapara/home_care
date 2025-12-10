import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Pagination from "../../../../Utility/Pagination/Pagination";
import { GetComplianceAiReportById } from "../../../../Redux/Thunks/ReportsThunks/ComplianceAiThunk";
import DateRangePicker from "../../../../Utility/DatePicker/DateRangePicker";
import { DateTimeFromISOString } from "../../../../Utility/DateTimeFromISOString/DateTimeFromISOString";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";

export default function ComplianceAiReportView({ organizationId }) {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [dateRange, setDateRange] = useState({ startDate: "", endDate: "" });
  const handleFilter = () => {
    const data = { startDate: dateRange.startDate, endDate: dateRange.endDate };
    dispatch(
      GetComplianceAiReportById({
        organizationId,
        data,
      })
    );
  };

  const handleReset = () => {
    setDateRange({ startDate: "", endDate: "" });
    dispatch(GetComplianceAiReportById({ organizationId, currentPage }));
  };

  const complianceGetByIdData = useSelector(
    (state) => state?.complianceAiReport?.Get_Compliance_AiReportById
  );

  const complianceGetByIdLoading = useSelector(
    (state) => state?.complianceAiReport?.loading?.GetComplianceAiReportById
  );

  const listingData = complianceGetByIdData?.data;
  const totalResults = complianceGetByIdData?.total;
  const totalPages = complianceGetByIdData?.totalPages;

  const handlePageChange = (page) => {
    setCurrentPage(page);
    dispatch(
      GetComplianceAiReportById(organizationId, page, {
        startDate: dateRange.startDate,
        endDate: dateRange.endDate,
      })
    );
  };

  return (
    <>
      <div
        className="offcanvas offcanvas-end !w-[50%]"
        tabIndex="-1"
        id="viewReportOffcanvas"
        aria-labelledby="viewReportOffcanvasLabel"
      >
        <div className="offcanvas-header bg-success-new d-flex justify-content-between align-items-center">
          <h5
            className="offcanvas-title text-white"
            id="viewReportOffcanvasLabel"
          >
            API Report Details
          </h5>
          <button
            type="button"
            className="btn-close btn-close-white opacity-100"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <div className="border-bottom p-2 mb-3 rounded">
            <h6 className="mb-2">Select Date Range</h6>
            <div className="row gy-2">
              <div className="col-md-4">
                <DateRangePicker
                  startDate={dateRange.startDate}
                  endDate={dateRange.endDate}
                  onChange={({ startDate, endDate }) => {
                    setDateRange({ startDate, endDate });
                  }}
                  className={"form-control-sm form-control"}
                />
              </div>
              <div className="col mt-2 d-flex items-center gap-2">
                <button
                  className="btn btn-sm btn-primary"
                  onClick={handleFilter}
                >
                  Filter
                </button>
                <button className="btn btn-sm btn-danger" onClick={handleReset}>
                  Reset
                </button>
              </div>
            </div>
          </div>
          <table className="table table-bordered table-striped table-sm">
            <thead className="bg-light">
              <tr>
                <th>Total Amount</th>
                <th>Total Credit</th>
                <th>Last Purchased Date</th>
                <th>Last Purchased By</th>
              </tr>
            </thead>
            <tbody>
              {complianceGetByIdLoading ? (
                <tr>
                  <td colSpan={4} className="text-center py-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </td>
                </tr>
              ) : listingData && listingData.length > 0 ? (
                listingData.map((item, index) => (
                  <tr key={index}>
                    <td>${item.totalAmount}</td>
                    <td>{item.totalCredit}</td>
                    <td>{DateTimeFromISOString(item.purchasedAt)}</td>
                    <td>{item.purchasedBy}</td>
                  </tr>
                ))
              ) : (
                <NoDataFound colSpan={4} />
              )}
            </tbody>
          </table>
        </div>
        <Pagination
          handlePageChange={handlePageChange}
          listingData={listingData}
          totalResults={totalResults}
          totalPages={totalPages}
          currentPage={currentPage}
        />
      </div>
    </>
  );
}
