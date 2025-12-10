import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

export function PatientSurveyChart() {
  const chartRef = useRef(null);
  const [activeTab, setActiveTab] = useState("weekly");
  const chartInstance = useRef(null); // Store chart instance

  useEffect(() => {
    if (!chartRef.current) return;
    
    const ts_barChart_15 = chartRef.current?.getContext("2d");

    const chartData = {
      labels: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      datasets: [
        {
          label: "Last 7 Days",
          data: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7],
          borderColor: "rgb(85, 127, 241)",
          borderWidth: 0,
          barPercentage: 0.6,
          backgroundColor: "rgb(85, 127, 241)",
        },
      ],
    };

    const chart = new Chart(ts_barChart_15, {
      type: "bar",
      data: chartData,
      options: {
        indexAxis: "y",
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          x: {
            beginAtZero: true,
          },
          y: {
            ticks: {
              padding: 5,
            },
          },
        },
      },
    });

    chartInstance.current = chart; // Store chart instance

    return () => {
      chart.destroy();
    };
  }, []);

  // ✅ Move handleTabClick OUTSIDE useEffect
  const handleTabClick = (tab) => {
    setActiveTab(tab);

    if (!chartInstance.current) return; // Ensure chart exists

    const newData =
      tab === "weekly"
        ? {
            labels: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            datasets: [
              {
                label: "Last 7 Days",
                data: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7],
                borderColor: "rgb(85, 127, 241)",
                borderWidth: 0,
                barPercentage: 0.6,
                backgroundColor: "rgb(85, 127, 241)",
              },
            ],
          }
        : tab === "monthly"
        ? {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
            datasets: [
              {
                label: "Last 30 Days",
                data: [0.2, 0.3, 0.4, 0.5],
                borderColor: "rgb(85, 127, 241)",
                borderWidth: 0,
                barPercentage: 0.5,
                backgroundColor: "rgb(85, 127, 241)",
              },
            ],
          }
        : {
            labels: [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ],
            datasets: [
              {
                label: "Last 12 Months",
                data: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 0.1, 0.2],
                borderColor: "rgb(85, 127, 241)",
                borderWidth: 0,
                barPercentage: 0.5,
                backgroundColor: "rgb(85, 127, 241)",
              },
            ],
          };

    chartInstance.current.data = newData;
    chartInstance.current.update();
  };

  return (
    <div className="col-xl-6">
      <div
        className="card card-height-100 brdr-radius card-animate"
        id="user-activity1"
      >
        <div className="card-header card-header-title d-flex align-items-center justify-content-between">
          <h4 className="mb-0 text-theme-red fw-600">Survey By Patients</h4>
          <ul
            className="nav nav-tabs justify-content-center border-0 chart-tab mt-2 mb-2"
            role="tablist"
          >
            <li className="nav-item me-2">
              <a
                className={`nav-link surveyTab rounded-1 border border-0 ${
                  activeTab === "weekly" ? "active" : ""
                }`}
                onClick={() => handleTabClick("weekly")}
              >
                Weekly
              </a>
            </li>
            <li className="nav-item me-2">
              <a
                className={`nav-link surveyTab rounded-1 border border-0 ${
                  activeTab === "monthly" ? "active" : ""
                }`}
                onClick={() => handleTabClick("monthly")}
              >
                Monthly
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link surveyTab rounded-1 border border-0 ${
                  activeTab === "yearly" ? "active" : ""
                }`}
                onClick={() => handleTabClick("yearly")}
              >
                Yearly
              </a>
            </li>
          </ul>
        </div>
        <div className="card-body ps-sm-3 ps-0 pb-2">
          <canvas ref={chartRef} id="ts_barChart_15" />
        </div>
      </div>
    </div>
  );
}

// another survey chart

export function CaregiverSurveyChart() {
  const chartRef = useRef(null);
  const [activeTab, setActiveTab] = useState("weekly");
  const chartInstance = useRef(null); // Store chart instance

  useEffect(() => {
    if (!chartRef.current) return;

    const ts_barChart_16 = chartRef.current?.getContext("2d");

    const chartData = {
      labels: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      datasets: [
        {
          label: "Last 7 Days",
          data: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7],
          borderColor: "#3ab0be",
          borderWidth: 0,
          barPercentage: 0.5,
          backgroundColor: "#3ab0be",
        },
      ],
    };

    const chart = new Chart(ts_barChart_16, {
      type: "bar",
      data: chartData,
      options: {
        indexAxis: "y",
        plugins: {
          legend: {
            display: false,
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

    chartInstance.current = chart; // Store chart instance

    return () => {
      chart.destroy();
    };
  }, []);

  // ✅ Move handleTabClick OUTSIDE useEffect
  const handleTabClick = (tab) => {
    setActiveTab(tab);

    if (!chartInstance.current) return; // Ensure chart exists

    const newData =
      tab === "weekly"
        ? {
            labels: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            datasets: [
              {
                label: "Last 7 Days",
                data: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7],
                borderColor: "#3ab0be",
                borderWidth: 0,
                barPercentage: 0.5,
                backgroundColor: "#3ab0be",
              },
            ],
          }
        : tab === "monthly"
        ? {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
            datasets: [
              {
                label: "Last 30 Days",
                data: [0.2, 0.3, 0.4, 0.5],
                borderColor: "#3ab0be",
                borderWidth: 0,
                barPercentage: 0.5,
                backgroundColor: "#3ab0be",
              },
            ],
          }
        : {
            labels: [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ],
            datasets: [
              {
                label: "Last 12 Months",
                data: [0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 0.1, 0.2],
                borderColor: "#3ab0be",
                borderWidth: 0,
                barPercentage: 0.5,
                backgroundColor: "#3ab0be",
              },
            ],
          };

    chartInstance.current.data = newData;
    chartInstance.current.update();
  };

  return (
    <div className="col-xl-6">
      <div
        className="card card-height-100 brdr-radius card-animate"
        id="user-activity1"
      >
        <div className="card-header card-header-title d-flex align-items-center justify-content-between">
          <h4 className="mb-0 text-theme-red fw-600">Survey By Caregivers</h4>
          <ul
            className="nav nav-tabs border-0 chart-tab1 justify-content-center mt-2 mb-2"
            role="tablist"
          >
            <li className="nav-item me-2">
              <a
                className={`nav-link surveyTabCaregiver rounded-1 border border-0 ${
                  activeTab === "weekly" ? "active" : ""
                }`}
                onClick={() => handleTabClick("weekly")}
                id="weekly-tab1"
              >
                Weekly
              </a>
            </li>
            <li className="nav-item me-2">
              <a
                className={`nav-link surveyTabCaregiver rounded-1 border border-0 ${
                  activeTab === "monthly" ? "active" : ""
                }`}
                onClick={() => handleTabClick("monthly")}
                id="monthly-tab1"
              >
                Monthly
              </a>
            </li>
            <li className="nav-item">
              <a
                className={`nav-link surveyTabCaregiver rounded-1 border border-0 ${
                  activeTab === "yearly" ? "active" : ""
                }`}
                onClick={() => handleTabClick("yearly")}
                id="yearly-tab1"
              >
                Yearly
              </a>
            </li>
          </ul>
        </div>
        <div className="card-body ps-sm-3 ps-0 pb-2">
          <canvas ref={chartRef} id="ts_barChart_16" />
        </div>
      </div>
    </div>
  );
}

// another survey chart

export function PatientRatingsChart() {
  const chartRef = useRef(null);

  useEffect(() => {
    const lineChart_8 = chartRef.current?.getContext("2d");

    const chart = new Chart(lineChart_8, {
      type: "line",
      data: {
        labels: ["1 Star", "2 Star", "3 Star", "4 Star", "5 Star"],
        datasets: [
          {
            label: "Patient Ratings",
            data: [35, 25, 40, 80, 80],
            borderColor: "#09b570",
            borderWidth: 2,
            backgroundColor: "transparent",
            pointBackgroundColor: "#09b570",
            tension: 0.5,
          },
        ],
      },
      options: {
        plugins: {
          legend: false,
        },
        scales: {
          y: {
            ticks: {
              beginAtZero: true,
              max: 100,
              min: 0,
              stepSize: 10,
              padding: 10,
            },
          },
          x: {
            ticks: {
              padding: 6,
            },
          },
        },
      },
    });

    return () => chart.destroy();
  }, []);

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col-auto">
              <h4 className="mb-0 text-theme-red fw-600">Patient Ratings</h4>
            </div>
          </div>
        </div>
        <div className="card-body">
          <canvas ref={chartRef} id="lineChart_8" />
        </div>
      </div>
    </div>
  );
}

// another survey chart

export function CaregiverRatingsChart() {
  const chartRef = useRef(null);

  useEffect(() => {
    if (chartRef.current) {
      const lineChart_9 = chartRef.current?.getContext("2d");

      const chart = new Chart(lineChart_9, {
        type: "line",
        data: {
          labels: ["1 Star", "2 Star", "3 Star", "4 Star", "5 Star"],
          datasets: [
            {
              label: "Caregiver Ratings",
              data: [55, 65, 85, 60, 95, 100],
              borderColor: "#e7683a",
              borderWidth: 2,
              backgroundColor: "transparent",
              pointBackgroundColor: "#e7683a",
              tension: 0.5,
            },
          ],
        },
        options: {
          plugins: {
            legend: false,
          },
          scales: {
            y: {
              ticks: {
                beginAtZero: true,
                max: 100,
                min: 0,
                stepSize: 10,
                padding: 10,
              },
            },
            x: {
              ticks: {
                padding: 6,
              },
            },
          },
        },
      });

      return () => chart.destroy();
    }
  }, []);

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col-auto">
              <h4 className="mb-0 text-theme-red fw-600">Caregivers Ratings</h4>
            </div>
          </div>
        </div>
        <div className="card-body">
          <canvas ref={chartRef} id="lineChart_9" />
        </div>
      </div>
    </div>
  );
}
