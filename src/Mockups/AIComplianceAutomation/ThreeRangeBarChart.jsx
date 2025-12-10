import { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

const RANGE_OPTIONS = [
  { key: "all", label: "All" },
  { key: "last7", label: "Last 7 Days" },
  { key: "last30", label: "Last 30 Days" },
  { key: "last90", label: "Last 90 Days" },
];

export function ThreeRangeBarChart({ cardTitle, series }) {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const [selectedRange, setSelectedRange] = useState("all");
  const labels = series.map((s) => s.name);

  useEffect(() => {
    if (!chartRef.current) return;
    const ctx = chartRef.current.getContext("2d");
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }
    const colors = ["#0A91D5", "#09B570", "#E7683A", "#8B5CF6"];
    let datasets = [];
    if (selectedRange === "all") {
      datasets = [
        {
          label: "Last 7 Days",
          data: series.map((s) => s.last7 ?? 0),
          backgroundColor: "#0A91D5",
          borderWidth: 0,
          barPercentage: 0.6,
          categoryPercentage: 0.6,
        },
        {
          label: "Last 30 Days",
          data: series.map((s) => s.last30 ?? 0),
          backgroundColor: "#09B570",
          borderWidth: 0,
          barPercentage: 0.6,
          categoryPercentage: 0.6,
        },
        {
          label: "Last 90 Days",
          data: series.map((s) => s.last90 ?? 0),
          backgroundColor: "#E7683A",
          borderWidth: 0,
          barPercentage: 0.6,
          categoryPercentage: 0.6,
        },
      ];
    } else {
      const labelText =
        RANGE_OPTIONS.find((r) => r.key === selectedRange)?.label ??
        "Selected Range";

      datasets = [
        {
          label: labelText,
          data: series.map((s) => s[selectedRange] ?? 0),
          backgroundColor: labels.map((_, idx) => colors[idx % colors.length]),
          borderWidth: 0,
          barPercentage: 0.6,
          categoryPercentage: 0.6,
        },
      ];
    }

    const chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets,
      },
      options: {
        plugins: {
          legend: {
            display: true,
            position: "bottom",
            labels: {
              boxWidth: 12,
              boxHeight: 12,
              usePointStyle: true,
            },
          },
        },
        scales: {
          x: {
            ticks: {
              autoSkip: false,
              maxRotation: 0,
              minRotation: 0,
            },
          },
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 5,
            },
          },
        },
        maintainAspectRatio: false,
      },
    });
    chartInstanceRef.current = chart;
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, [JSON.stringify(series), selectedRange, labels.join(",")]);

  return (
    <div className="col-xl-6">
      <div className="card card-height-100 brdr-radius">
        <div className="card-header align-items-center d-flex card-header-title">
          <h4 className="mb-0 text-theme-red fw-600">{cardTitle}</h4> 
          <div className="ms-auto">
            <select
              className="form-select form-select-sm w-auto"
              value={selectedRange}
              onChange={(e) => setSelectedRange(e.target.value)}
            >
              {RANGE_OPTIONS.map((r) => (
                <option key={r.key} value={r.key}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="card-body h-[400px]">
          <canvas ref={chartRef} />
        </div>
      </div>
    </div>
  );
}
