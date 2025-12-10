import React, { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";
import Loader from "../../Utility/Loader/Loader";
 
export const TSBarChart = ({ data, loading }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);
 
 
  const last7Days = [
    data?.Last7Days?.[0]?.total,
    data?.Last7Days?.[0]?.open,
    data?.Last7Days?.[0]?.solved,
  ];
  const last30Days = [
    data?.Last30Days?.[0]?.total,
    data?.Last30Days?.[0]?.open,
    data?.Last30Days?.[0]?.solved,
  ];
  const last90Days = [
    data?.Last90Days?.[0]?.total,
    data?.Last90Days?.[0]?.open,
    data?.Last90Days?.[0]?.solved,
  ];
 
 
 
  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy(); // Destroy previous instance if it exists
    }
 
    const ctx = chartRef.current?.getContext("2d");
 
    chartInstance.current = new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Total", "Open", "Closed"],
        datasets: [
          {
            label: "7 Days",
            data: last7Days,
            backgroundColor: "rgb(10, 145, 213)",
            borderColor: "rgb(10, 145, 213)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "30 Days",
            data: last30Days,
            backgroundColor: "rgb(9, 181, 112)",
            borderColor: "rgb(9, 181, 112)",
            borderWidth: 1,
            barPercentage: 0.5,
          },
          {
            label: "90 Days",
            data: last90Days,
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
  }, [data]);
 
  return (
    <>
      {loading?.TicketingOverviewChart ? (
        <Loader />
      ) : (
        <canvas ref={chartRef} id="ts_barChart_13"></canvas>
      )}
    </>
  )
};
 