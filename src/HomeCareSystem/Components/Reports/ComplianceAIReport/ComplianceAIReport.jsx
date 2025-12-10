import { useEffect, useState } from "react";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import bootstrapBundleMin from "bootstrap/dist/js/bootstrap.bundle.min";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import {
  GetComplianceAiReport,
  GetComplianceAiReportById,
} from "../../../../Redux/Thunks/ReportsThunks/ComplianceAiThunk";
import Pagination from "../../../../Utility/Pagination/Pagination";
import ComplianceAiReportFilter from "./ComplianceAiReportFilter";
import ComplianceAiReportView from "./ComplianceAiReportView";
import { DateTimeFromISOString } from "../../../../Utility/DateTimeFromISOString/DateTimeFromISOString";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../../../../Utility/Loader/Loader";

const exportToCSV = (data, filename = "Compliance Ai Report.csv") => {
  const headers = [
    "Agency",
    "Total Amount",
    "Total Credit",
    "Last Purchased Date",
    "Last Purchased By",
  ];
  const csvRows = [
    headers.join(","),
    ...data.map((item) => {
      const dateTime = moment(item.LastpurchasedAt)
        .utc()
        .format("MM/DD/YYYY HH:mm a");
      return [
        `"${item.OrganizationName}"`,
        item.TotalAmount,
        item.TotalCredit,
        `${dateTime}`,
        `${item.Lastpurchasedby}`,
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

export default function ComplianceAIReport() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedReport, setSelectedReport] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    organizationName: "",
    purchedAtStart: "",
    purchedAtEnd: "",
  });
  const dispatch = useDispatch();

  const [selectedIndex, setSelectedIndex] = useState(null);

  const handleView = (report, i) => {
    setSelectedIndex(i);
    setSelectedReport(report);
    dispatch(
      GetComplianceAiReportById({ organizationId: report.OrganizationId })
    );
    const offCanvas = new bootstrapBundleMin.Offcanvas(
      document.getElementById("viewReportOffcanvas")
    );
    offCanvas.show();
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const organizationName = searchParams.get("organizationName") || "";
    const purchedAtStart = searchParams.get("purchedAtStart") || "";
    const purchedAtEnd = searchParams.get("purchedAtEnd") || "";
    const page = parseInt(searchParams.get("page") || "1", 10);
    setFilters({ organizationName, purchedAtStart, purchedAtEnd });
    setCurrentPage(page);
    dispatch(
      GetComplianceAiReport({
        page,
        organizationName,
        purchedAtStart,
        purchedAtEnd,
      })
    );
  }, []);

  const complianceListingData = useSelector(
    (state) => state?.complianceAiReport?.Get_Compliance_AiReport
  );
  const complianceLoading = useSelector(
    (state) => state?.complianceAiReport?.loading?.GetComplianceAiReport
  );

  const updateURL = (newFilters, newPage = 1) => {
    const params = new URLSearchParams();
    if (newFilters.organizationName)
      params.set("organizationName", newFilters.organizationName);
    if (newFilters.purchedAtStart)
      params.set("purchedAtStart", newFilters.purchedAtStart);
    if (newFilters.purchedAtEnd)
      params.set("purchedAtEnd", newFilters.purchedAtEnd);
    params.set("page", newPage);
    navigate({ search: params.toString() }, { replace: false });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    updateURL(filters, page);
    dispatch(GetComplianceAiReport({ page, ...filters }));
  };

  return (
    <div>
      <UseTitle formattedTitle="API Report" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <ComplianceAiReportFilter
              filters={filters}
              setFilters={setFilters}
              onFilter={() => {
                updateURL(filters, 1);
                dispatch(GetComplianceAiReport({ page: 1, ...filters }));
                setCurrentPage(1);
              }}
              onReset={() => {
                const resetFilters = {
                  organizationName: "",
                  purchedAtStart: "",
                  purchedAtEnd: "",
                };
                setFilters(resetFilters);
                updateURL(resetFilters, 1);
                dispatch(GetComplianceAiReport({ page: 1 }));
                setCurrentPage(1);
              }}
            />
            <div className="row">
              <div className="col-xl-12">
                <div className="d-flex align-items-center justify-end mb-3">
                  <button
                    type="button"
                    className="btn btn-success btn-success-new py-1"
                    onClick={() => exportToCSV(complianceListingData?.data)}
                    disabled={complianceListingData?.data?.length === 0}
                  >
                    <i className="ri-export-line me-1 align-middle"></i>
                    Export
                  </button>
                </div>
              </div>
              <div className="col-xl-12">
                <div className="card mb-2 h-inherit">
                  <div className="card-body mt-[10px] p-2">
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered table-sm main-table">
                        <thead className="table-light">
                          <tr className="bg-green">
                            <th>Agency</th>
                            <th>Total Amount</th>
                            <th>Total Credit</th>
                            <th>Last Purchased Date</th>
                            <th>Last Purchased By</th>
                            <th className="text-center">Action</th>
                          </tr>
                        </thead>
                        <tbody
                          className={`relative ${
                            complianceLoading ? "h-[300px]" : ""
                          }`}
                        >
                          {complianceLoading ? (
                            <Loader />
                          ) : complianceListingData?.data?.length > 0 ? (
                            complianceListingData?.data?.map((item, i) => (
                              <tr key={i}>
                                <td>{item.OrganizationName}</td>
                                <td>${item.TotalAmount}</td>
                                <td>{item.TotalCredit}</td>
                                <td>
                                  {DateTimeFromISOString(item.LastpurchasedAt)}
                                </td>
                                <td>{item.Lastpurchasedby}</td>
                                <td className="text-center">
                                  <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    onClick={() => handleView(item, i)}
                                  >
                                    <i className="ri-eye-line align-middle"></i>
                                  </button>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <NoDataFound colSpan={6} />
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Pagination
              handlePageChange={handlePageChange}
              listingData={complianceListingData?.data}
              totalResults={complianceListingData?.total}
              totalPages={complianceListingData?.totalPages}
              currentPage={complianceListingData?.currentPage}
            />
          </div>
        </div>
        <ComplianceAiReportView
          organizationId={selectedReport?.OrganizationId}
        />
      </div>
    </div>
  );
}
