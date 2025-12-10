import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export const TotalBlastChart = () => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy(); // Destroy previous instance if it exists
    }

    const ctx = chartRef.current?.getContext("2d");

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Sent"],
        datasets: [
          {
            label: "7 Days",
            data: [75],
            backgroundColor: "rgb(10, 145, 213)",
            borderColor: "rgb(10, 145, 213)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "30 Days",
            data: [90],
            backgroundColor: "rgb(9, 181, 112)",
            borderColor: "rgb(9, 181, 112)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "90 Days",
            data: [69],
            backgroundColor: "rgb(231, 104, 58)",
            borderColor: "rgb(231, 104, 58)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
        ],
      },
      options: {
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
          y: {
            beginAtZero: true,
          },
        },
      },
    });

    return () => {
      chartInstance.current.destroy(); // Cleanup on unmount
    };
  }, []);

  return <canvas ref={chartRef} id="ts_barChart_8"></canvas>;
};
