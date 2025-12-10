import { useState } from "react";
import { ComplianceSubmittedChart } from "./ComplianceSubmittedChart";
import { HHAItemsUpdatedChart } from "./HHAItemsUpdatedChart";

export default function Dashboard() {
  const [loading, setLoading] = useState(false);

  const complianceStats = [
    {
      name: "Background Check",
      last7: 10,
      last30: 40,
      last90: 90,
    },
    {
      name: "CPR Certification",
      last7: 4,
      last30: 18,
      last90: 35,
    },
    {
      name: "Annual Health Assessment",
      last7: 3,
      last30: 10,
      last90: 22,
    },
    {
      name: "TB Test",
      last7: 2,
      last30: 7,
      last90: 18,
    },
  ];
  const hhaStats = [
    {
      name: "Background Check",
      last7: 5,
      last30: 22,
      last90: 55,
    },
    {
      name: "CPR Certification",
      last7: 3,
      last30: 12,
      last90: 30,
    },
    {
      name: "Annual Health Assessment",
      last7: 2,
      last30: 8,
      last90: 20,
    },
    {
      name: "TB Test",
      last7: 1,
      last30: 6,
      last90: 15,
    },
  ];

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="row">
          <div className="col-12 p-4">
            <div className="row">
              <div className="grid grid-cols-4 gap-4 pb-4">
                <div className="flex col-span-1 flex-col p-3 gap-3 bg-success-new rounded shadow-lg justify-between">
                  <h3 className="text-white text-lg font-medium ">
                    Total Caregivers
                  </h3>
                  <div className="flex justify-between items-center">
                    <h2 className="fs-22 fw-semibold ff-secondary text-white">
                      156
                    </h2>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white rounded fs-3">
                        <i className="ri-group-line text-dark"></i>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex col-span-1 flex-col p-3 gap-3 bg-info-new rounded shadow-lg justify-between">
                  <h3 className="text-white text-lg font-medium ">
                    Pending Items
                  </h3>
                  <div className="flex justify-between items-center">
                    <h2 className="fs-22 fw-semibold ff-secondary text-white">
                      425
                    </h2>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white rounded fs-3">
                        <i className="ri-time-line text-dark"></i>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex col-span-1 flex-col p-3 gap-3 bg-warning-new rounded shadow-lg justify-between">
                  <h3 className="text-white text-lg font-medium ">
                    Overdue Items
                  </h3>
                  <div className="flex justify-between items-center">
                    <h2 className="fs-22 fw-semibold ff-secondary text-white">
                      210
                    </h2>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white rounded fs-3">
                        <i className="ri-time-line text-dark"></i>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex col-span-1 flex-col p-3 gap-3 bg-primary-new rounded shadow-lg justify-between">
                  <h3 className="text-white text-lg font-medium ">
                    Calls Today
                  </h3>
                  <div className="flex justify-between items-center">
                    <h2 className="fs-22 fw-semibold ff-secondary text-white">
                      140
                    </h2>
                    <div className="avatar-sm flex-shrink-0">
                      <span className="avatar-title bg-white rounded fs-3">
                        <i className="ri-time-line text-dark"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <ComplianceSubmittedChart
                complianceData={complianceStats}
                loading={loading}
              />
              <HHAItemsUpdatedChart hhaData={hhaStats} loading={loading} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
