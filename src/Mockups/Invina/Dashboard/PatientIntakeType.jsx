import React from 'react'
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function PatientIntakeType() {

    // Sample Data
  const data = {
    labels: ["PT", "OT", "Speech", "ABA", "Nursing"],
    datasets: [
      {
        label: "Total Patients",
        data: [40, 25, 15, 10, 8],
        backgroundColor:[
            "#0a91d5",
            "#09b570",
            "#e7683a",
        ] ,
        barThickness: 80,       
        maxBarThickness: 30,    
        categoryPercentage: 0.6,
        barPercentage: 1
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h4 className="mb-3 text-theme-red fw-600">
        Total Patient by Intake Types
      </h4>

      <Bar data={data} options={options} />
    </div>
  )
}
