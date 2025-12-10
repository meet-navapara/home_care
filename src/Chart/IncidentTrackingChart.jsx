import React, { useEffect, useRef, useState } from 'react';
import Chart from 'chart.js/auto';

export function IncidentTrackingChart(){
  const chartRef = useRef(null);
  const [selectedCoordinator, setSelectedCoordinator] = useState(null);  

  useEffect(() => {
    const incident_chart = chartRef.current?.getContext('2d');

    const chart = new Chart(incident_chart, {
      type: 'bar',
      data: {
        defaultFontFamily: 'Poppins',
        labels: ["Total Incidents By Coordinator"], 
        datasets: [
          {
            label: "Last 7 Days",
            data: [75, 69, 90, 40],  
            borderColor: 'rgb(10 145 213)',
            borderWidth: 0,
            barPercentage: 0.5,
            backgroundColor: 'rgb(10 145 213)'
          },
          {
            label: "Last 30 Days",
            data: [90, 81, 66, 50],  
            borderColor: 'rgb(9 181 112)',
            borderWidth: 0,
            barPercentage: 0.5,
            backgroundColor: 'rgb(9 181 112)'
          },
          {
            label: "Last 90 Days",
            data: [69, 90, 40, 75],  
            borderColor: 'rgb(231 104 58)',
            borderWidth: 0,
            barPercentage: 0.5,
            backgroundColor: 'rgb(231 104 58)'
          }
        ]
      },
      options: {
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              font: {
                size: 12,
              },
              usePointStyle: true,
            }
          },
        },
        scales: {
          y: {
            ticks: {
              beginAtZero: true
            }
          },
        },
      }
    });

    return () => chart.destroy(); 
  }, [selectedCoordinator]);  

  const handleCoordinatorChange = (event) => {
    setSelectedCoordinator(event.target.value); 
  
  };

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col">
              <h4 className="mb-0 text-theme-red fw-600">Incidents By Coordinator</h4>
            </div>
          </div>
        </div>
        <div className="card-body pb-0">
          <div className="row mb-3">
            <div className="col-auto ms-auto">
              <div className="form-select-new">
                <select
                  className="form-select form-select-sm"
                  aria-label="Default select example"
                  value={selectedCoordinator}  
                  onChange={handleCoordinatorChange}  
                >
                  <option value="">Select Coordinator</option>  
                  <option value="1">James Smith</option>
                  <option value="2">Alice Brown</option>
                  <option value="3">John Doe</option>
                </select>
              </div>
            </div>
          </div>
          <div className="row mb-3">
            <canvas ref={chartRef} id="incident_chart" />
          </div>
        </div>
      </div>
    </div>
  );
};