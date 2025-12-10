import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export function AICallSentimentAnalyzerCharts() {
  const chartRef = useRef(null);

  useEffect(() => {
    const callsPossitiveCanvas = document.getElementById("calls_possitive");
    if (callsPossitiveCanvas) {
      callsPossitiveCanvas.height = 137;

      const callsPossitive = callsPossitiveCanvas?.getContext("2d");

      const myChart = new Chart(callsPossitive, {
        type: "line",
        data: {
          labels: ["Last 7 Days", "Last 30 Days", "Last 90 Days"],
          datasets: [
            {
              label: "Coordination",
              data: [2, 4, 2],
              borderColor: "rgba(249, 58, 11, 1)",
              borderWidth: 2,
              backgroundColor: "transparent",
              pointBackgroundColor: "rgba(249, 58, 11, 1)",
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
              min: 1,
              max: 5,
              ticks: {
                stepSize: 1,
                callback: function (value) {
                  return value;
                },
              },
            },
            x: {
              ticks: {
                padding: 5,
              },
            },
          },
        },
      });
      chartRef.current = myChart;
      return () => {
        if (chartRef.current) {
          chartRef.current.destroy();
        }
      };
    }
  }, []);

  return (
    <>
      <div className="col-xl-6">
        <div className="card card-height-100 brdr-radius card-animate">
          <div className="card-header card-header-title flex justify-between items-center">
            <h4 className="card-title mb-0 fw-600 text-theme-red">
              Overall Rating by Department
            </h4>
            <div className="form-select-new">
              <select
                className="form-select form-select-sm"
                aria-label="Default select example"
              >
                <option>Select Department</option>
                <option>HR</option>
                <option selected>Coordination</option>
                <option>NHTD</option>
              </select>
            </div>
          </div>
          <div className="card-body pb-4 mb-2">
            <div className="row mb-2">
              <div className="col-auto ms-auto"></div>
            </div>
            <canvas id="calls_possitive" />
          </div>
        </div>
      </div>
    </>
  );
}

export function OverallRatingByCategory() {
  const chartRef = useRef(null);

  useEffect(() => {
    const barChart_1 = chartRef.current?.getContext("2d");
    chartRef.current.parentNode.style.height = "300px";

    const myChart = new Chart(barChart_1, {
      type: "bar",
      data: {
        labels: [
          "Clarity and Tone",
          "Listening Skills",
          "Language Barriers",
          "Response Time",
          "Resolution Effectiveness",
          "Follow-up Action",
          "Empathy Level",
          "Conflict Management",
          "Problem-Solving Skills",
          "Outcome",
        ],
        datasets: [
          {
            label: "My First dataset",
            data: [1, 4, 3, 5, 4, 3, 4, 1, 4, 3],
            borderColor: [
              "rgba(9, 181, 12, 1)",
              "rgba(4, 164, 168, 1)",
              "rgba(231, 104, 58, 1)",
              "rgba(75, 192, 192, 1)",
              "rgba(153, 102, 255, 1)",
              "rgba(231, 104, 58, 1)",
              "rgba(199, 199, 199, 1)",
              "rgba(83, 102, 255, 1)",
              "rgba(255, 99, 132, 1)",
              "rgba(9, 181, 12, 1)",
            ],
            borderWidth: 0,
            barPercentage: 0.9,
            backgroundColor: [
              "rgba(9, 181, 12, 1)",
              "rgba(10, 145, 213, 1)",
              "rgba(4, 164, 168, 1)",
              "rgba(231, 104, 58, 1)",
              "rgba(153, 102, 255, 1)",
              "rgba(231, 104, 58, 1)",
              "rgba(199, 199, 199, 1)",
              "rgba(83, 102, 255, 1)",
              "rgba(255, 99, 132, 1)",
              "rgba(9, 181, 12, 1)",
            ],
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
              beginAtZero: false,
              stepSize: 1,
              suggestedMin: 1,
              suggestedMax: 5,
            },
          },
        },
      },
    });

    return () => {
      myChart.destroy();
    };
  }, []);

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header card-header-title d-flex justify-content-between align-items-center">
          <h4 className="card-title mb-0 fw-600 text-theme-red">
            Overall Rating by Category
          </h4>
          <div className="form-select-new">
            <select
              className="form-select form-select-sm"
              aria-label="Default select example"
            >
              <option selected>Select</option>
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
            </select>
          </div>
        </div>
        <div className="card-body">
          <canvas ref={chartRef} id="barChart_1" />
        </div>
      </div>
    </div>
  );
}
