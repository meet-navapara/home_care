import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ComplianceBlastCount,
  ComplianceBlastDropdown,
} from "../../../../Redux/Thunks/Admin/NotificationThunks";
import { AsyncPaginate } from "react-select-async-paginate";
import { ComplianceBlastChart } from "../../../../Chart/NotificationSystemChart/ComplianceBlastChart";
import Loader from "../../../../Utility/Loader/Loader";

export default function ComplianceBlast() {
  const dispatch = useDispatch();
  const loadedItemsRef = useRef([]);
  const chartData = useSelector(
    (state) => state?.notification?.Compliance_Blast_Count
  );
  const loading = useSelector(
    (state) => state.notification?.loading?.ComplianceBlastCount
  );
  const [selectedChart, setSelectedChart] = useState("");

  const loadExpirationItems = useCallback(
    async (search, loadedOptions, { page }) => {
      const res = await dispatch(
        ComplianceBlastDropdown({ Page: page, Search: search })
      );
      const data = res?.payload?.data || [];
      const totalCount = res?.payload?.total || 0;

      const options = data.map((item) => ({
        label: item.ExpirationItem,
        value: item.ExpirationItem,
      }));
      loadedItemsRef.current = [...loadedItemsRef.current, ...options];
      return {
        options,
        hasMore: loadedItemsRef.current.length < totalCount,
        additional: { page: page + 1 },
      };
    },
    [dispatch]
  );

  const fetchChartData = async () => {
    await dispatch(
      ComplianceBlastCount(
        selectedChart ? { expirationItem: selectedChart } : {}
      )
    );
    // setChartData(res?.payload || {});
  };

  useEffect(() => {
    fetchChartData();
  }, [selectedChart, dispatch]);

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate ">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col-auto">
              <h4 className="mb-0  text-theme-red fw-600">Compliance Blasts</h4>
            </div>
            <div className="col-auto ms-auto">
              <div className="form-select-new w-[300px]">
                <AsyncPaginate
                  className="react-select-container"
                  classNamePrefix="react-select"
                  placeholder="Select..."
                  onChange={(value) => setSelectedChart(value.value)}
                  debounceTimeout={300}
                  loadOptions={loadExpirationItems}
                  additional={{ page: 1 }}
                  isClearable
                />
              </div>
            </div>
          </div>
        </div>
        <div className="card-body">
          {loading && <Loader />}
          <ComplianceBlastChart
            chartData={chartData}
            selectedChart={selectedChart}
          />
        </div>
      </div>
    </div>
  );
}
