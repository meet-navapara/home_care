import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export const BlastStatusByLanguageChart = () => {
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
        labels: ["Sent", "Failed"],
        datasets: [
          {
            label: "Last 7 Days",
            data: [75, 69],
            backgroundColor: "rgb(9, 181, 112)",
            borderColor: "rgb(9, 181, 112)",
            borderWidth: 1,
            barPercentage: 0.4,
          },
          {
            label: "Last 30 Days",
            data: [90, 81],
            backgroundColor: "rgb(231, 104, 58)",
            borderColor: "rgb(231, 104, 58)",
            borderWidth: 1,
            barPercentage: 0.4,
          },
          {
            label: "Last 90 Days",
            data: [90, 81],
            backgroundColor: "rgb(10, 145, 213)",
            borderColor: "rgb(10, 145, 213)",
            borderWidth: 1,
            barPercentage: 0.4,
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
            max: 120, // Ensure Y-axis extends to 120
          },
        },
      },
    });

    return () => {
      chartInstance.current.destroy(); // Cleanup on unmount
    };
  }, []);

  return <canvas ref={chartRef} id="blast_status_lang"></canvas>;
};

// Blast Status  (dashboard-multi-lingual-call-blast)

export const BlastStatusChart = () => {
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
        labels: ["Sent", "Failed"],
        datasets: [
          {
            label: "Blast",
            data: [75, 69],
            backgroundColor: "rgb(85, 127, 241)",
            borderColor: "rgb(85, 127, 241)",
            borderWidth: 1,
            barPercentage: 0.3,
          },
        ],
      },
      options: {
        indexAxis: "y", // Set chart to horizontal bars
        plugins: {
          legend: {
            display: false, // Hide the legend as per original code
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            max: 100, // Ensure axis extends properly
          },
          y: {
            ticks: {
              padding: 0,
            },
          },
        },
      },
    });

    return () => {
      chartInstance.current.destroy(); // Cleanup on unmount
    };
  }, []);

  return <canvas ref={chartRef} id="blast_status"></canvas>;
};
