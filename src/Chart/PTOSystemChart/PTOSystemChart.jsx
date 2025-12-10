import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";
import { Line } from "react-chartjs-2";

// pto by discipline (office pto page)

export const PTOByDiscipline = () => {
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
        labels: ["HHA", "PCA", "PA"],
        datasets: [
          {
            label: "Last 7 Days",
            data: [75, 69, 90],
            backgroundColor: "rgb(85, 127, 241)",
            borderColor: "rgb(85, 127, 241)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "Last 30 Days",
            data: [90, 81, 66],
            backgroundColor: "#f13a88",
            borderColor: "#f13a88",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "Last 90 Days",
            data: [69, 90, 40],
            backgroundColor: "#3ab0be",
            borderColor: "#3ab0be",
            borderWidth: 1,
            barPercentage: 0.5,
          },
        ],
      },
      options: {
        indexAxis: "y", // Set chart to horizontal bars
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
            max: 100, // Ensure axis extends properly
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

  return <canvas ref={chartRef} id="ts_barChart_14"></canvas>;
};

// Register Chart.js components
// ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export const PTOByDepartment = () => {
  const data = {
    labels: ["PA", "PCA", "HHA"],
    datasets: [
      {
        label: "Last 7 Days",
        data: [50, 160, 170],
        borderColor: "#0a91d5",
        backgroundColor: "rgba(10, 145, 213, 0.2)",
        borderWidth: 2,
        fill: true,
      },
      {
        label: "Last 30 Days",
        data: [30, 190, 280],
        borderColor: "#09b570",
        backgroundColor: "rgba(9, 181, 112, 0.2)",
        borderWidth: 2,
        fill: true,
      },
      {
        label: "Last 90 Days",
        data: [90, 50, 130],
        borderColor: "#e7683a",
        backgroundColor: "rgba(231, 104, 58, 0.2)",
        borderWidth: 2,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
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
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        min: 0,
        max: 300,
        ticks: {
          stepSize: 50,
        },
      },
    },
  };

  return (
    <div className="h-[300px]">
      <Line data={data} options={options} />
    </div>
  );
};
