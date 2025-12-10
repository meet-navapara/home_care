/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";
import Loader from "../Utility/Loader/Loader";
import Select, { components } from "react-select";
import debounce from "lodash.debounce";
import { AsyncPaginate } from "react-select-async-paginate";

export function TimesheetManagementChart({
  data,
  coordinators,
  handleCoordinatorChange,
  loading,
  getCoordinateData,
}) {
  const chartRef = useRef(null);
  const [page, setPage] = useState(1);
  const [options, setOptions] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const totalPages = coordinators?.totalPages || 1;
  const currentPage = coordinators?.currentPage || 1;

  // Chart data setup
  const last7Days = [
    data?.Last7DaysTimesheets?.sent,
    data?.Last7DaysTimesheets?.Received,
    data?.Last7DaysTimesheets?.Completed,
  ];
  const last30Days = [
    data?.Last30DaysTimesheets?.sent,
    data?.Last30DaysTimesheets?.Received,
    data?.Last30DaysTimesheets?.Completed,
  ];
  const last90Days = [
    data?.Last90DaysTimesheets?.sent,
    data?.Last90DaysTimesheets?.Received,
    data?.Last90DaysTimesheets?.Completed,
  ];

  // Initial load/prop change
  useEffect(() => {
    if (coordinators?.data) {
      // setOptions(coordinators.data);
      setPage(currentPage);
      setHasMore(currentPage < totalPages);
    }
  }, [coordinators, currentPage, totalPages]);

  // Chart
  useEffect(() => {
    const ctx = chartRef.current?.getContext("2d");
    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        defaultFontFamily: "Poppins",
        labels: ["Sent", "Received", "Completed"],
        datasets: [
          {
            label: "7 Days",
            data: last7Days || [0, 0, 0],
            borderColor: "rgb(10 145 213)",
            borderWidth: 0,
            barPercentage: 0.5,
            backgroundColor: "rgb(10 145 213)",
          },
          {
            label: "30 Days",
            data: last30Days || [0, 0, 0],
            borderColor: "rgb(9 181 112)",
            borderWidth: 0,
            barPercentage: 0.5,
            backgroundColor: "rgb(9 181 112)",
          },
          {
            label: "90 Days",
            data: last90Days || [0, 0, 0],
            borderColor: "rgb(231 104 58)",
            borderWidth: 0,
            barPercentage: 0.5,
            backgroundColor: "rgb(231 104 58)",
          },
        ],
      },
      options: {
        plugins: {
          legend: {
            display: true,
            position: "top",
            labels: {
              font: { size: 12 },
              usePointStyle: true,
            },
          },
        },
        scales: {
          y: { ticks: { beginAtZero: true, stepSize: 1 } },
        },
      },
    });
    return () => chart.destroy();
  }, [data]);

  // Debounced fetch with pagination
  const debouncedGetCoordinateData = useCallback(
    debounce((searchTerm = "", pageNum = 1) => {
      getCoordinateData(searchTerm, pageNum).then((result) => {
        const nextOptions = result?.data || [];
        const total = result?.totalPages || 1;
        const curr = result?.currentPage || 1;
        if (pageNum === 1) {
          setOptions(nextOptions);
        } else {
          setOptions((prev) => {
            const updated = [...prev, ...nextOptions];
            console.log("Updated Options:", updated);
            return updated;
          });
        }
        setPage(curr);
        setHasMore(curr < total);
      });
    }, 300),
    [getCoordinateData]
  );

  // Search
  const handleInputChange = (value, actionMeta) => {
    if (actionMeta.action === "input-change") {
      setInputValue(value);
      setPage(1);
      setHasMore(true);
      debouncedGetCoordinateData(value, 1);
    }
  };

  // Infinite scroll
  const handleMenuScrollToBottom = () => {
    if (hasMore && !loading?.TimeSheetCoordinator) {
      const nextPg = page + 1;
      debouncedGetCoordinateData(inputValue, nextPg);
    }
  };

  const loadOptions = async (inputValue, loadedOptions, { page }) => {
    console.log("loadOptions", inputValue, loadedOptions, page);
    // Call your API/getCoordinateData with searchTerm and page
    const result = await getCoordinateData(inputValue, page);
    if (!result)
      return { options: [], hasMore: false, additional: { page: 1 } };

    const newOptions = result.data.map((coordinator) => ({
      label: coordinator.Coordinators,
      value: coordinator.CoordinatorID,
    }));

    return {
      options: newOptions,
      hasMore: result.currentPage < result.totalPages,
      additional: { page: result.currentPage + 1 },
    };
  };

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius">
        <div className="card-header align-items-center d-flex card-header-title">
          <h4 className="mb-0 text-theme-red fw-600">
            Timesheets By Coordinator
          </h4>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-auto ms-auto">
              <div className="form-select-new">
                <AsyncPaginate
                  placeholder="Select Coordinator"
                  loadOptions={loadOptions}
                  onChange={(selected) => {
                    handleCoordinatorChange({
                      target: { value: selected ? selected.value : "" },
                    });
                  }}
                  additional={{ page: 1 }}
                  debounceTimeout={300}
                  isClearable
                  isSearchable
                  classNamePrefix="react-select"
                  className="react-select-container"
                  menuPortalTarget={document.body}
                  styles={{
                    container: (base) => ({
                      ...base,
                      width: 300,
                      minWidth: 200,
                    }),
                    menuPortal: (base) => ({
                      ...base,
                      zIndex: 9999,
                    }),
                  }}
                  isLoading={loading?.TimeSheetCoordinator}
                />
              </div>
            </div>
          </div>
          {loading?.TimeSheetCoordinatorChart ? (
            <Loader />
          ) : (
            <canvas ref={chartRef} id="ts_barChart_4" />
          )}
        </div>
      </div>
    </div>
  );
}

// another timesheet chart

export function DisciplineChartComponent({ data, loading }) {
  const chartRef = useRef(null);

  useEffect(() => {
    const ts_barChart_5 = chartRef.current?.getContext("2d");
    if (data?.length > 0) {
      const label = data?.map((item) => item?.EmploymentType);
      const Sevendays = data?.map((item) => item?.time[0]?.Last7Days);
      const Thirtydays = data?.map((item) => item?.time[1]?.Last30Days);
      const Ninetydays = data?.map((item) => item?.time[2]?.Last90Days);
      const chart = new Chart(ts_barChart_5, {
        type: "bar",
        data: {
          defaultFontFamily: "Poppins",
          labels: label,
          datasets: [
            {
              label: "Last 7 Days",
              data: Sevendays || [0, 0, 0],
              borderColor: "rgb(85 127 241)",
              borderWidth: 0,
              barPercentage: 0.5,
              backgroundColor: "rgb(85 127 241)",
            },
            {
              label: "Last 30 Days",
              data: Thirtydays || [0, 0, 0],
              borderColor: "#f13a88",
              borderWidth: 0,
              barPercentage: 0.5,
              backgroundColor: "#f13a88",
            },
            {
              label: "Last 90 Days",
              data: Ninetydays || [0, 0, 0],
              borderColor: "#3ab0be",
              borderWidth: 0,
              barPercentage: 0.5,
              backgroundColor: "#3ab0be",
            },
          ],
        },
        options: {
          indexAxis: "y",
          plugins: {
            legend: {
              display: true,
              position: "top",
              labels: {
                font: {
                  size: 12,
                },
                usePointStyle: true,
              },
            },
          },
          scales: {
            x: {
              beginAtZero: true,
            },
            y: {
              ticks: {
                padding: 10,
              },
            },
          },
        },
      });

      return () => chart.destroy();
    }
  }, [data]);
  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate ">
        <div className="card-header card-header-title">
          <h4 className="mb-0 text-theme-red fw-600">
            Timesheets By Discipline
          </h4>
        </div>
        <div className="card-body">
          {loading?.TimeSheetDisciplineChart ? (
            <Loader />
          ) : (
            <canvas ref={chartRef} id="ts_barChart_5" />
          )}
        </div>
      </div>
    </div>
  );
}
