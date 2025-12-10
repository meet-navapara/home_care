import { ThreeRangeBarChart } from "./ThreeRangeBarChart";
import Loader from "../../Utility/Loader/Loader";

export function ComplianceSubmittedChart({ complianceData, loading }) {
  if (loading) {
    return (
      <div className="col-xl-6">
        <div className="card card-height-100 brdr-radius">
          <div className="card-header align-items-center d-flex card-header-title">
            <h4 className="mb-0 text-theme-red fw-600">
              Compliance Items Submitted
            </h4>
          </div>
          <div className="card-body d-flex align-items-center justify-content-center">
            <Loader />
          </div>
        </div>
      </div>
    );
  }
  const series = complianceData.map((item) => ({
    name: item.name,
    last7: item.last7,
    last30: item.last30,
    last90: item.last90,
  }));
  return (
    <ThreeRangeBarChart
      cardTitle="Compliance Items Submitted"
      series={series}
    />
  );
}
