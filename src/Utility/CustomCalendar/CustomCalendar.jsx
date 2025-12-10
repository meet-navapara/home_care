import { useState } from "react";
import { Calendar, momentLocalizer, Views } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { TimeFromISOString } from "../DateTimeFromISOString/TimeFromISOString";
import Loader from "../Loader/Loader";
import "./CustomCalendar.css";

const localizer = momentLocalizer(moment);

export default function CustomCalendar({
  events = [],
  onMonthChange,
  loading,
}) {
  const [view, setView] = useState(Views.MONTH);
  const [date, setDate] = useState(new Date());
  const height = 560;

  const handleNavigate = (date, currentView, action) => {
    if (!(date instanceof Date)) return;
    setDate(date);
    if (!onMonthChange) return;
    let startDate = "";
    let endDate = "";
    if (view === "month") {
      startDate = moment(date).startOf("month").format("YYYY-MM-DD");
      endDate = moment(date).endOf("month").format("YYYY-MM-DD");
    }
    if (view === "week") {
      startDate = moment(date).startOf("week").format("YYYY-MM-DD");
      endDate = moment(date).endOf("week").format("YYYY-MM-DD");
    }
    if (view === "day") {
      startDate = moment(date).format("YYYY-MM-DD");
      endDate = moment(date).format("YYYY-MM-DD");
    }
    if (action === "TODAY") {
      if (view === "month") {
        startDate = moment().startOf("month").format("YYYY-MM-DD");
        endDate = moment().endOf("month").format("YYYY-MM-DD");
      }
      if (view === "week") {
        startDate = moment().startOf("week").format("YYYY-MM-DD");
        endDate = moment().endOf("week").format("YYYY-MM-DD");
      }
      if (view === "day") {
        startDate = moment().format("YYYY-MM-DD");
        endDate = moment().format("YYYY-MM-DD");
      }
    }
    onMonthChange({ startDate, endDate, date });
  };

  function CustomToolbar({ onNavigate, label }) {
    return (
      <>
        {loading && <Loader />}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 12,
          }}
        >
          <div className="btn-group" role="group" aria-label="Basic example">
            <button
              className="btn bg-[#3577f126] rounded-end-0 text-[#3577f1] hover:bg-[#3577f1] hover:text-white btn-sm"
              onClick={() => onNavigate("PREV")}
            >
              <i className="ri-arrow-left-s-line text-[16px]"></i>
            </button>
            <button
              className="btn bg-[#3577f126] hover:bg-[#3577f1] ms-[1px] text-[#3577f1] hover:text-white rounded-start-0 btn-sm"
              onClick={() => onNavigate("NEXT")}
            >
              <i className="ri-arrow-right-s-line text-[16px]"></i>
            </button>
          </div>
          <button
            className="btn btn-outline-primary btn-sm me-2"
            onClick={() => onNavigate("TODAY")}
          >
            Today
          </button>
          <span className="flex-grow-1 text-center text-uppercase text-[#495057] font-[500] text-[16px]">
            {label}
          </span>
          <div className="btn-group" role="group" aria-label="Basic example">
            {["month", "week", "day"].map((v) => (
              <button
                key={v}
                className={`btn btn-sm ${
                  view === v ? "btn-primary" : "btn-light border"
                }`}
                onClick={() => setView(v)}
                style={{ minWidth: 60 }}
              >
                {v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </>
    );
  }

  const handleSelectEvent = (event) => {
    console.log("Calendar event clicked:", event);
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return "";
    const safeStr = timeStr.includes("T") ? timeStr : timeStr.replace(" ", "T");
    return TimeFromISOString(safeStr);
  };

  function EventRenderer({ event }) {
    const name =
      event.raw?.Name || event.raw?.CaregiverName || event.title || "Unknown";
    const visit = event.visitId || event.raw?.VisitId || "";
    const startTime =
      formatTime(event.raw?.Start) || formatTime(event.raw?.ScheduleDateTime);
    const endTime = formatTime(event.raw?.End);
    return (
      <div className="flex flex-col">
        <div className="font-normal text-[8px] leading-[20px]">{name}</div>
        {visit && (
          <div className="text-[8px] opacity-95">
            <span className="mr-2">{visit}</span>
          </div>
        )}
        {(startTime || endTime) && (
          <div className="text-[8px] opacity-90">
            {startTime}
            {startTime && endTime ? " - " : ""}
            {endTime}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white relative overflow-y-scroll">
      <Calendar
        localizer={localizer}
        defaultView={Views.MONTH}
        events={events}
        startAccessor="start"
        popup={true}
        endAccessor="end"
        style={{ height }}
        view={view}
        onView={(newView) => {
          setView(newView);
          let startDate = "";
          let endDate = "";
          if (newView === "month") {
            startDate = moment(date).startOf("month").format("YYYY-MM-DD");
            endDate = moment(date).endOf("month").format("YYYY-MM-DD");
          }
          if (newView === "week") {
            startDate = moment(date).startOf("week").format("YYYY-MM-DD");
            endDate = moment(date).endOf("week").format("YYYY-MM-DD");
          }
          if (newView === "day") {
            startDate = moment(date).format("YYYY-MM-DD");
            endDate = moment(date).format("YYYY-MM-DD");
          }
          onMonthChange({ startDate, endDate, date });
        }}
        date={date}
        onNavigate={handleNavigate}
        views={["day", "week", "month", "agenda"]}
        components={{
          toolbar: (props) => { 
            return <CustomToolbar {...props} />;
          },
          event: (props) => <EventRenderer {...props} />,
        }}
        onSelectEvent={handleSelectEvent}
        eventPropGetter={(event) => { 
          const backgroundColor = event.raw?.Color || "#3577f1";
          const isCompleted = event.raw?.Flag === "completed";
          const borderColor = isCompleted ? "#2E8540" : "#B22222";
          return {
            style: {
              backgroundColor,
              color: "#0f0660ff",
              borderRadius: "6px",
              border: "none",
              padding: "4px 8px",
              borderLeft: `4px solid ${borderColor}`,
              paddingLeft: "6px",
            },
          };
        }}
      />
    </div>
  );
}
