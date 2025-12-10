import React, { useRef, useEffect } from "react";
import { Chart } from "chart.js/auto";

export const ComplianceBlastChart = ({ chartData }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (!chartData) return;

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current?.getContext("2d");

    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Sent"],
        datasets: [
          {
            label: "Last 7 Days",
            data: [chartData?.Last7Days || 0],
            backgroundColor: "rgb(85, 127, 241)",
            borderColor: "rgb(85, 127, 241)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "Last 30 Days",
            data: [chartData?.Last30Days || 0],
            backgroundColor: "#f13a88",
            borderColor: "#f13a88",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "Last 90 Days",
            data: [chartData?.Last90Days || 0],
            backgroundColor: "#3ab0be",
            borderColor: "#3ab0be",
            borderWidth: 1,
            barPercentage: 0.5,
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
              font: { size: 12 },
              usePointStyle: true,
            },
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            max: Math.max(
              chartData?.Last7Days || 0,
              chartData?.Last30Days || 0,
              chartData?.Last90Days || 0,
              100
            ),
          },
          y: {
            ticks: { padding: 10 },
          },
        },
      },
    });

    return () => {
      chartInstance.current?.destroy();
    };
  }, [chartData]);

  return <canvas ref={chartRef} id="ts_barChart_9"></canvas>;
};
