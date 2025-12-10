import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  RecipientType,
  TotalBlastChartData,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { TotalBlastChart } from "../../../../Chart/NotificationSystemChart/TotalBlastChart";
import Loader from "../../../../Utility/Loader/Loader";

export default function TotalBlast() {
  const dispatch = useDispatch();

  const dropdownData = useSelector(
    (state) => state?.notification?.Recipient_Type
  );

  useEffect(() => {
    dispatch(RecipientType());
  }, []);

  const chartData = useSelector(
    (state) => state?.notification?.Total_Blast_Chart
  );
  const loading = useSelector(
    (state) => state.notification?.loading?.TotalBlastChartData
  );
  const [selectedChart, setSelectedChart] = useState("");

  const fetchChartData = async () => {
    await dispatch(
      TotalBlastChartData(selectedChart ? { recipientType: selectedChart } : {})
    );
  };
  useEffect(() => {
    fetchChartData();
  }, [selectedChart, dispatch]);

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header  card-header-title ">
          <div className="row">
            <div className="col-auto">
              <h4 className="mb-0 text-theme-red fw-600">Total Blasts </h4>
            </div>
            <div className="col-auto ms-auto">
              <div className="form-select-new">
                <select
                  className="form-select form-select-sm"
                  aria-label="Default select example"
                  onChange={(e) => setSelectedChart(e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownData?.data?.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="card-body pb-0 ">
          <div className="card-body relative d-flex align-items-center justify-content-center flex-column h-100">
            {loading && <Loader />}
            <TotalBlastChart
              chartData={chartData}
              selectedChart={selectedChart}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
