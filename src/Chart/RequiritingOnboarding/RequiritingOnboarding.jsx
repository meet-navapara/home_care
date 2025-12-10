import React, { useEffect, useRef, useState } from "react";
import ApexCharts from "apexcharts";

export function RecruitOnboardingChart() {
  const [selectedOnboarder, setSelectedOnboarder] = useState("Select");

  useEffect(() => {
    const getChartColorsArray = (elementId) => {
      const element = document.getElementById(elementId);
      if (element) {
        const colors = element.getAttribute("data-colors");
        if (colors) {
          return JSON.parse(colors).map((color) => {
            let formattedColor = color.replace(" ", "");
            if (formattedColor.indexOf(",") === -1) {
              return (
                getComputedStyle(document.documentElement).getPropertyValue(
                  formattedColor
                ) || formattedColor
              );
            } else {
              const colorParts = formattedColor.split(",");
              return `rgba(${getComputedStyle(
                document.documentElement
              ).getPropertyValue(colorParts[0])},${colorParts[1]})`;
            }
          });
        }
      }
     
      return [];
    };

    const chartColors = getChartColorsArray("sales-forecast-chart");

    const options = {
      series: [
        { name: "Sent", data: [37] },
        { name: "Received", data: [12] },
        { name: "Updated", data: [18] },
      ],
      chart: { type: "bar", height: 341, toolbar: { show: false } },
      plotOptions: { bar: { horizontal: false, columnWidth: "65%" } },
      stroke: { show: true, width: 5, colors: ["transparent"] },
      xaxis: {
        categories: [""],
        axisTicks: { show: false },
        title: {
          text: "Reminders",
          style: { color: "#78909C", fontSize: "12px", fontWeight: 400 },
        },
      },
      yaxis: { tickAmount: 4, min: 0 },
      fill: { opacity: 1 },
      legend: { show: true, position: "bottom" },
      colors: chartColors,
    };

    const chart = new ApexCharts(
      document?.querySelector("#sales-forecast-chart"),
      options
    );
    chart.render();

    return () => chart.destroy();
  }, []);

  return (
    <div className="col-xl-4">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col-auto">
              <h4 className="mb-0 text-theme-red fw-600">Leads By Onboarder</h4>
            </div>
            <div className="col-auto ms-auto">
              <div className="form-select-new">
                <select
                  className="form-select form-select-sm"
                  value={selectedOnboarder}
                  onChange={(e) => setSelectedOnboarder(e.target.value)}
                >
                  <option>Select</option>
                  <option>Sarah</option>
                  <option>Emily</option>
                  <option>Susan</option>
                  <option>Patricia</option>
                  <option>Mary</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div
            id="sales-forecast-chart"
            data-colors='["#09b570", "#0a91d5", "#e7683a"]'
            className="apex-charts"
            dir="ltr"
          ></div>
        </div>
      </div>
    </div>
  );
}

export function RecruiterLeadsChart() {


  const chartRendered = useRef(false); // ✅ Prevent double rendering

  useEffect(() => {
    if (chartRendered.current) return; // ✅ Already rendered, exit

    chartRendered.current = true; // ✅ Mark as rendered


    const getChartColorsArray = (elementId) => {
      const element = document.getElementById(elementId);
      if (element) {
        const colors = element.getAttribute("data-colors");
        if (colors) {
          return JSON.parse(colors).map((color) => {
            let formattedColor = color.replace(" ", "");
            if (formattedColor.indexOf(",") === -1) {
              return (
                getComputedStyle(document.documentElement).getPropertyValue(
                  formattedColor
                ) || formattedColor
              );
            } else {
              const colorParts = formattedColor.split(",");
              return `rgba(${getComputedStyle(
                document.documentElement
              ).getPropertyValue(colorParts[0])},${colorParts[1]})`;
            }
          });
        }
      }

      return [];
    };

    const colors = getChartColorsArray("user_device_pie_charts");
    if (colors.length) {
      const options = {
        series: [78.56, 105.02, 42.89],
        labels: ["Desktop", "Mobile", "Tablet"],
        chart: { type: "donut", height: 219 },
        plotOptions: { pie: { size: 100, donut: { size: "76%" } } },
        dataLabels: { enabled: false },
        legend: { show: false },
        stroke: { width: 0 },
        colors,
      };

      const chart = new ApexCharts(
        document?.querySelector("#user_device_pie_charts"),
        options
      );
      chart.render();
    }
  }, []);

  return (
    <div className="col-xl-4">
      <div className="card card-height-100 brdr-radius card-animate">
        <div className="card-header card-header-title">
          <div className="row">
            <div className="col-auto">
              <h4 className="mb-0 text-theme-red fw-600">Leads By Recruiter</h4>
            </div>
            <div className="col-auto ms-auto">
              <div className="form-select-new">
                <select className="form-select form-select-sm">
                  <option>Select</option>
                  <option>Sarah</option>
                  <option>Emily</option>
                  <option>Susan</option>
                  <option>Patricia</option>
                  <option>Mary</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="card-body d-flex align-items-center">
          <div>
            <div
              id="user_device_pie_charts"
              data-colors='["#09b570", "#0a91d5", "#e7683a"]'
              className="apex-charts"
              dir="ltr"
            />
            <table className="table table-borderless table-height mt-3">
              <tbody>
                <tr className="timesheet-discipline-green">
                  <td className="py-2 fw-medium">
                    <i className="ri-checkbox-blank-circle-fill text-success-new align-middle me-2" />
                    Last 7 Days
                  </td>
                  <td className="text-end py-2 text-muted">254</td>
                </tr>
                <tr className="timesheet-discipline-warning">
                  <td className="py-2 fw-medium">
                    <i className="ri-checkbox-blank-circle-fill text-info-new align-middle me-2" />
                    Last 30 Days
                  </td>
                  <td className="text-end py-2 text-muted">6254</td>
                </tr>
                <tr className="timesheet-discipline-danger">
                  <td className="py-2 fw-medium">
                    <i className="ri-checkbox-blank-circle-fill text-warning-new align-middle me-2" />
                    Last 90 Days
                  </td>
                  <td className="text-end py-2 text-muted">62514</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
