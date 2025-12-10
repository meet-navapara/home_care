import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export const TotalBlastChart = ({ chartData, selectedChart }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
  useEffect(() => {
    if (
      !chartData ||
      !chartData.Last7Days ||
      !chartData.Last30Days ||
      !chartData.Last90Days
    )
      return;

    // Destroy previous chart if exists
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current?.getContext("2d");

    // Map selectedChart to key

    // const key = getDataKey();

    // // Safely extract value
    // const extractValue = (arr) =>
    //   arr && arr.length > 0 && arr[0][key] !== undefined ? arr[0][key] : 0;

    const dataForChart = {
      labels: ["Sent"],
      datasets: [
        {
          label: "7 Days",
          data: [chartData.Last7Days?.[0]?.count],
          backgroundColor: "rgb(10, 145, 213)",
          borderColor: "rgb(10, 145, 213)",
          borderWidth: 1,
          barPercentage: 0.5,
        },
        {
          label: "30 Days",
          data: [chartData.Last30Days?.[0]?.count],
          backgroundColor: "rgb(9, 181, 112)",
          borderColor: "rgb(9, 181, 112)",
          borderWidth: 1,
          barPercentage: 0.5,
        },
        {
          label: "90 Days",
          data: [chartData.Last90Days?.[0]?.count],
          backgroundColor: "rgb(231, 104, 58)",
          borderColor: "rgb(231, 104, 58)",
          borderWidth: 1,
          barPercentage: 0.5,
        },
      ],
    };

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: dataForChart,
      options: {
        responsive: true,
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
          y: {
            ticks: {
              beginAtZero: true,
              stepSize: 1,
            },
          },
        },
      },
    });

    return () => {
      chartInstance.current?.destroy();
    };
  }, [chartData, selectedChart]);

  return <canvas ref={chartRef}></canvas>;
};
