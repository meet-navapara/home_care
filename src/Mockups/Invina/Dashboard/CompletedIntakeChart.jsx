import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

export default function CompletedIntakeChart() {

  const data = {
    labels: ["", "", "", "", "", "", ""], 
    datasets: [
      {
        label: "Completed",
        data: [80, 90, 110, 100, 115, 120, 124],
        borderColor: "#C3002F",
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4, // curve
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <Line data={data} options={options} height={45} />
  );
}
