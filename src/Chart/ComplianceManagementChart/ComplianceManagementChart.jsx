import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

export const ComplianceChart = () => {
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
        labels: ["Last 7 Days", "Last 30 Days", "Last 90 Days"],
        datasets: [
          {
            label: "Sent",
            data: [75, 69, 90],
            backgroundColor: "rgb(10, 145, 213)",
            borderColor: "rgb(10, 145, 213)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "Received",
            data: [90, 81, 66],
            backgroundColor: "rgb(9, 181, 112)",
            borderColor: "rgb(9, 181, 112)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "Updated",
            data: [69, 90, 40],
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

  return <canvas ref={chartRef} id="compliance_chart"></canvas>;
};

// Compliance By Coordinator

export const ComplianceCoordinatorChart = () => {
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
        labels: ["Sent", "Received", "Updated"],
        datasets: [
          {
            label: "7 Days",
            data: [75, 69, 90],
            backgroundColor: "rgb(85, 127, 241)",
            borderColor: "rgb(85, 127, 241)",
            borderWidth: 1,
            barPercentage: 0.9,
          },
          {
            label: "30 Days",
            data: [90, 81, 66],
            backgroundColor: "#e7683a",
            borderColor: "#e7683a",
            borderWidth: 1,
            barPercentage: 0.9,
          },
          {
            label: "90 Days",
            data: [69, 90, 40],
            backgroundColor: "#3ab0be",
            borderColor: "#3ab0be",
            borderWidth: 1,
            barPercentage: 0.9,
          },
        ],
      },
      options: {
        indexAxis: "y", // Horizontal bar chart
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
            max: 100, // Ensures the x-axis scale goes up to 100
            barThickness: 50, // Adjust bar thickness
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

  return <canvas ref={chartRef} id="ts_barChart_12"></canvas>;
};

// Compliance Blast Chart

export const ComplianceBlastChart = () => {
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
            label: "Last 7 Days",
            data: [88],
            backgroundColor: "rgb(85, 127, 241)",
            borderColor: "rgb(85, 127, 241)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "Last 30 Days",
            data: [65],
            backgroundColor: "#f13a88",
            borderColor: "#f13a88",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "Last 90 Days",
            data: [55],
            backgroundColor: "#3ab0be",
            borderColor: "#3ab0be",
            borderWidth: 1,
            barPercentage: 0.5,
          },
        ],
      },
      options: {
        indexAxis: "y", // Horizontal bar chart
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
            max: 100, // Ensures the x-axis goes up to 100
          },
          y: {
            ticks: {
              padding: 10,
            },
          },
        },
      },
    });

    return () => {
      chartInstance.current.destroy(); // Cleanup on unmount
    };
  }, []);

  return <canvas ref={chartRef} id="ts_barChart_9"></canvas>;
};
