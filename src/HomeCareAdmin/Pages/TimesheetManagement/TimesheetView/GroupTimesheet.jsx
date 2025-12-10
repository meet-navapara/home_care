import React, { useEffect, useState } from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useDispatch, useSelector } from "react-redux";
import {
  GetGroupTimesheet,
  TimesheetGroupStore,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Loader from "../../../../Utility/Loader/Loader";
import { GroupTimesheetSignature } from "./TimesheetSignature";
import moment from "moment";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import EditRequestModel from "./EditRequestModel";
import { BiHelpCircle } from "react-icons/bi";
import { Popover, Typography } from "@mui/material";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import { SignatureErrorModal } from "./SignatureErrorModal";
import { UCWords } from "../../../../Utility/UCWords/UCWords";
import _ from "lodash";
import { DayNameFromISOString } from "../../../../Utility/DateTimeFromISOString/DayNameFromISOString";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Google Translate Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <div>Translation service temporarily unavailable</div>;
    }

    return this.props.children;
  }
}

export default function GroupTimesheet() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const uniqueCode = localStorage.getItem("uniqueCode");
  const reduxData = useSelector((state) => state?.timesheet?.group_timesheet);
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(
      (reduxData?.data?.[0]?.IVRCallOutRequested == 1 &&
        reduxData?.data?.[0]?.VisitEndTime) ||
        (reduxData?.data?.[0]?.IVRCallInRequested == 1 &&
          reduxData?.data?.[0]?.VisitStartTime)
        ? { ...reduxData, reasons: [] }
        : reduxData
    );
  }, [reduxData]);

  const { control, watch, setValue, getValues, register, reset, handleSubmit } =
    useForm({
      defaultValues: {
        rows: [],
        duties: [],
      },
    });

  const watchedRows = watch("rows");

  const apiErrors = useSelector((state) => state?.apiStatus?.error?.timesheets);
  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.[`group_timesheet-${id}`]
  );
  const role = JSON.parse(localStorage.getItem("authToken"))?.role;

  const [caregiverSignature, setCaregiverSignature] = useState("");
  const [patientSignature, setPatientSignature] = useState("");
  const [signatureError, setSignatureError] = useState("");
  const [dutiesError, setDutiesError] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [selectedReason, setSelectedReason] = useState("");
  const [sendIVRClockIn, setSendIVRClockIn] = useState(0);
  const [visitId, setVisitId] = useState("");
  const [sendIVRClockOut, setSendIVRClockOut] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [allowReasonForNoSignature, setAllowReasonForNoSignature] =
    useState(false);
  const [noSignatureReason, setNoSignatureReason] = useState("");

  const open = Boolean(anchorEl);
  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("authToken"))?.access_token;
    const guestToken =
      JSON.parse(localStorage.getItem("authToken"))?.role ===
      "guest_timesheet_user";
    if (!token && !guestToken) {
      navigate(`/guest-login/${uniqueCode}`);
      localStorage.removeItem("uniqueCode");
    }
  }, [dispatch, id]);
  //ReviewNotes:-P1- Move to center of the page
  const formatTime = (timeString) => {
    const timeInput = TimeFromISOString(timeString);
    const [time, period] = timeInput.split(" ");
    const [hour, minute] = time.split(":");

    return {
      hour,
      minute,
      period,
    };
  };
  //ReviewNotes:-P1- Move to center of the page
  const convertTo24HourTime = (hour, minute, period) => {
    let h = parseInt(hour, 10);
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    return h * 60 + parseInt(minute, 10); // return total minutes
  };
  //ReviewNotes:-P1- Move to center of the page
  const calculateTotalHours = (startMin, endMin, startPeriod, endPeriod) => {
    // If both times are the same and AM/PM periods are the same, return 24:00
    //ReviewNotes:-P1- need to re-visit
    if (startMin === endMin && startPeriod === endPeriod) {
      return "24:00";
    }

    let diff = endMin - startMin;
    if (diff < 0) diff += 1440; // handle overnight

    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;

    return `${hours}:${minutes.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (apiErrors?.[0] || signatureError || dutiesError) {
      const signError = {
        Signature: signatureError,
        Duties: dutiesError,
      };
      // Filter out empty values from signError
      const filteredSignError = Object.fromEntries(
        Object.entries(signError).filter(([_, value]) => value)
      );

      const currentError =
        apiErrors?.[0] && Object.keys(apiErrors?.[0]).length > 0
          ? apiErrors?.[0]
          : filteredSignError;
      const firstErrorKey = Object.keys(currentError)[0];

      if (firstErrorKey) {
        const fieldElement = document.querySelector(
          `[name="${firstErrorKey}"], [data-name="${firstErrorKey}"]`
        );
        if (fieldElement) {
          fieldElement.scrollIntoView({ behavior: "smooth", block: "center" });
          fieldElement.focus();
        }
      }
    }
  }, [apiErrors?.[0], signatureError, dutiesError]);
  const MinimumPOCTask = Number(data?.MinimumPOCTask);
  const MinimumPersonalTask = Number(data?.MinimumPersonalTask);
  const getOrgAgenciesTaskIds = _.chain(data?.TaskIds)
    .split(",") // convert string to array
    .map(_.trim) // remove leading and trailing spaces
    .filter(Boolean) // remove empty strings
    .value(); // return array
  const dutiesCheck = getValues();
  let totalCompleted = 0;
  let personalCareCompleted = 0;

  // ✅ Collect all completed task codes
  let completedOccurrences = [];
  let requiredOccurrences = [];

  if (data?.duties?.length > 0 && data?.data?.length > 0) {
    data.duties.forEach((duty) => {
      data.data.forEach((dateItem) => {
        const weekDay = DayNameFromISOString(dateItem?.VisitDate);
        const dutyKey = `${duty.POCTaskCode}_${weekDay}`;
        const value = dutiesCheck[dutyKey];

        // If task is required → store ALL occurrences
        if (getOrgAgenciesTaskIds.includes(String(duty.POCTaskCode))) {
          requiredOccurrences.push(dutyKey);
        }

        // If completed → store occurrence
        if (value === "Complete" || value === "Client Refused") {
          completedOccurrences.push(dutyKey);
        }

        // Your old completion count logic stays
        if (value === "Complete") {
          totalCompleted++;
          if (duty.Category === "Personal Care") {
            personalCareCompleted++;
          }
        }
      });
    });
  }

  // Remove duplicates
  requiredOccurrences = [...new Set(requiredOccurrences)];
  completedOccurrences = [...new Set(completedOccurrences)];

  useEffect(() => {
    setAllowReasonForNoSignature(data?.data?.[0]?.AllowReasonForNoSignature);
    setNoSignatureReason(
      data?.data?.[0]?.NoSignatureReasonText
        ? data?.data?.[0]?.NoSignatureReasonText
        : ""
    );
    if (data?.data?.length) {
      const defaultRows = data.data.map((item) => {
        const startDate = item?.VisitStartTime
          ? DateFromISOString(item?.VisitStartTime)
          : DateFromISOString(item?.ScheduledStartTime);
        const startTime = item?.VisitStartTime
          ? item?.VisitStartTime
          : item?.ScheduledStartTime;
        const endTime = item?.VisitEndTime
          ? item?.VisitEndTime
          : item?.ScheduledEndTime;
        const visitDate = item?.VisitDate;
        const {
          hour: startHour,
          minute: startMinute,
          period: startPeriod,
        } = formatTime(startTime);
        const {
          hour: endHour,
          minute: endMinute,
          period: endPeriod,
        } = formatTime(endTime);

        return {
          startHour: startHour,
          startMinute: startMinute,
          startPeriod: startPeriod,
          endHour: endHour,
          endMinute: endMinute,
          endPeriod: endPeriod,
          ScheduledStartTime: DateFromISOString(startTime), // Scheduled startTime,
          ScheduledEndTime: DateFromISOString(endTime), // Scheduled startTime,
          VisitDate: DateFromISOString(visitDate), // Scheduled startTime,
          StartDate: startDate,
          EndDate: endTime,
        };
      });

      reset({ rows: defaultRows });
    }
  }, [data, reset]);

  function getUpdatedEndDate(
    startDate,
    startHour,
    startMinute,
    startPeriod,
    endHour,
    endMinute,
    endPeriod
  ) {
    const startTime = moment(
      `${startHour}:${startMinute} ${startPeriod}`,
      "hh:mm A"
    );
    const endTime = moment(`${endHour}:${endMinute} ${endPeriod}`, "hh:mm A");
    let updatedEndDate = startDate;

    if (
      startHour === endHour &&
      startMinute === endMinute &&
      startPeriod === endPeriod
    ) {
      updatedEndDate = moment(startDate, "MM/DD/YYYY")
        .add(1, "days")
        .format("MM/DD/YYYY");
    } else if (
      endTime.isBefore(startTime) ||
      (startPeriod === "PM" && endPeriod === "AM")
    ) {
      updatedEndDate = moment(startDate, "MM/DD/YYYY")
        .add(1, "days")
        .format("MM/DD/YYYY");
    }

    return updatedEndDate;
  }

  const loading = useSelector(
    (state) => state?.timesheet?.loading?.GetGroupTimesheet
  );

  const groupTimesheetData = async () => {
    await dispatch(
      GetGroupTimesheet({
        id,
        headers: {
          "x-guest-access": true,
        },
      })
    )
      .unwrap()
      .catch((error) => {
        if (error?.errorType == "UnauthorizedException") {
          navigate(`/guest-login/${uniqueCode}`);
          localStorage.removeItem("authToken");
          localStorage.removeItem("uniqueCode");
        }
      });
  };

  useEffect(() => {
    groupTimesheetData();
  }, []);
  //ReviewNotes:-P1- Move to center of the page
  const hoursTime = [
    ...[...Array(12)].map((_, i) => (i + 1).toString().padStart(2, "0")),
  ];
  //ReviewNotes:-P1- Move to center of the page
  const minTime = [...Array(60)].map((_, i) => i.toString().padStart(2, "0"));
  //ReviewNotes:-P1- Move to center of the page
  function getSignatureErrors({
    data,
    checkCompleteDuties,
    MinimumPOCTask,
    personalTaskCompleteDuties,
    MinimumPersonalTask,
    selectedReason,
    // completedTaskCodes,
    // requiredTaskIds,
  }) {
    const errors = [];

    if (
      data?.data?.[0]?.IVRCallInRequested == 1 ||
      data?.data?.[0]?.IVRCallOutRequested == 1
    ) {
      errors.push(
        "<strong>Pending Request:</strong> You cannot submit the timesheet until the edit request is approved by admin."
      );
      return `<ul  style="list-style-type:disc;padding-left: 20px">${errors
        .map((msg) => `<li>${msg}</li>`)
        .join("")}</ul>`;
    }

    // Week-wise validation
    if (data?.duties?.length > 0 && data?.data?.length > 0) {
      // Loop through each week (visit date)
      data.data.forEach((dateItem) => {
        const weekDay = DayNameFromISOString(dateItem?.VisitDate);
        let weekCompleteCount = 0;
        let weekPersonalTaskCount = 0;

        // Check duties for this specific week
        data.duties.forEach((duty) => {
          const dutyKey = `${duty.POCTaskCode}_${weekDay}`;
          const dutiesCheck = getValues(); // Get form values
          const value = dutiesCheck[dutyKey];

          // Count completed duties for this week
          if (value === "Complete") {
            weekCompleteCount++;
            if (duty.Category === "Personal Care") {
              weekPersonalTaskCount++;
            }
          }
        });

        // Validate minimum tasks for this week
        if (weekCompleteCount < MinimumPOCTask) {
          errors.push(
            `<strong>${weekDay}:</strong> Minimum ${MinimumPOCTask} Complete duties must be selected.`
          );
        }

        if (weekPersonalTaskCount < MinimumPersonalTask) {
          errors.push(
            `<strong>${weekDay}:</strong> Minimum ${MinimumPersonalTask} Complete Personal Task duties must be selected.`
          );
        }
      });
    }

    // ✅ Required Task IDs check
    const missingOccurrences = _.difference(
      requiredOccurrences,
      completedOccurrences
    );

    if (missingOccurrences.length > 0) {
      const chips = missingOccurrences
        .map(
          (item) =>
            `<span style="display:inline-block;background:#eee;padding:3px 6px;border-radius:4px;margin:2px;">${item?.replace("_", ": ")}</span>`
        )
        .join("");

      errors.push(`
    <span>The following duties must be completed for ALL visit days:</span>
    <span style="margin-top:6px">${chips}</span>
  `);
    }

    if (!selectedReason) {
      errors.push("Reason must be selected.");
    }
    if (!Array.isArray(data?.duties) || data?.duties.length === 0) {
      errors.push(
        "Please reach out to your coordinator, as there are no POCs assigned to this patient."
      );
    }
    console.log("errorSignatureMessage", errors);
    if (errors.length > 0) {
      return `<ul  style="list-style-type:disc;padding-left: 20px">${errors
        .map((msg) => `<li>${msg}</li>`)
        .join("")}</ul>`;
    }
    return null;
  }

  const errorSignatureMessage = getSignatureErrors({
    data,
    checkCompleteDuties: totalCompleted,
    MinimumPOCTask,
    personalTaskCompleteDuties: personalCareCompleted,
    MinimumPersonalTask,
    selectedReason,
    // completedTaskCodes,
    // requiredTaskIds: getOrgAgenciesTaskIds,
  });
  console.log(
    "errorSignatureMessage",
    getSignatureErrors({
      data,
      checkCompleteDuties: totalCompleted,
      MinimumPOCTask,
      personalTaskCompleteDuties: personalCareCompleted,
      MinimumPersonalTask,
      selectedReason,
      // completedTaskCodes,
      // requiredTaskIds: getOrgAgenciesTaskIds,
    })
  );

  useEffect(() => {
    {
      console.log("errorSignatureMessage", errorSignatureMessage);
    }
    if (errorSignatureMessage) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
      // setSignatureError("");
    }
  }, [errorSignatureMessage]);

  const onSubmit = async (formData) => {
    const getDateTime = (date, hour, minute, period) => {
      let h = (+hour % 12) + (period.toUpperCase() === "PM" ? 12 : 0);
      const [m, d, y] = date.split(/[/-]/).map(Number);
      const dt = new Date(y, m - 1, d, h, +minute);
      const pad = (n) => n.toString().padStart(2, "0");
      return `${pad(dt.getMonth() + 1)}/${pad(
        dt.getDate()
      )}/${dt.getFullYear()} ${pad(dt.getHours())}:${pad(
        dt.getMinutes()
      )}:${pad(dt.getSeconds())}`;
    };
    // const getDateTime = (date, hour, minute, period) => {
    //   return moment(
    //     `${date} ${hour}:${minute} ${period}`,
    //     "MM/DD/YYYY hh:mm A"
    //   ).format("MM/DD/YYYY hh:mm A");
    // };

    data?.duties?.length > 0 &&
      data?.duties?.forEach((duty) => {
        Object.keys(formData).forEach((key) => {
          if (key.startsWith(`${duty.POCTaskCode}_`)) {
            const value = formData[key];
            if (value === "Complete") {
              totalCompleted++;

              if (duty.Category === "Personal Care") {
                personalCareCompleted++;
              }
            }
          }
        });
      });

    if (errorSignatureMessage) {
      setSignatureError(errorSignatureMessage);
    } else {
      if (data?.duties?.length > 0 && totalCompleted < MinimumPOCTask) {
        setDutiesError(
          `Minimum ${MinimumPOCTask} Complete duties must be selected.`
        );
      } else if (
        data?.duties?.length > 0 &&
        personalCareCompleted < MinimumPersonalTask
      ) {
        setDutiesError(
          `Minimum ${MinimumPersonalTask} Complete Personal Task duties must be selected.`
        );
      } else {
        // if (
        //   data?.duties?.length > 0 &&
        //   (totalCompleted < MinimumPOCTask ||
        //     personalCareCompleted < MinimumPersonalTask)
        // ) {
        //   // Show error message
        //   setDutiesError(
        //     `At least ${MinimumPOCTask} total duties must be selected, with at least ${MinimumPersonalTask} from Personal Care.`
        //   );
        //   return;
        // } else {
        setDutiesError(""); // Clear error if all good

        const formattedTimesheets = data?.data?.map((visit, i) => {
          const visitDate = DateFromISOString(visit.VisitDate);
          // Calculate clock in/out based on watchedRows or any source
          const row = watchedRows?.[i];
          const updatedEndDate = getUpdatedEndDate(
            row?.StartDate,
            row?.startHour,
            row?.startMinute,
            row?.startPeriod,
            row?.endHour,
            row?.endMinute,
            row?.endPeriod
          );

          const clockInTime = row
            ? getDateTime(
                row?.StartDate,
                row?.startHour,
                row?.startMinute,
                row?.startPeriod
              )
            : "";

          const clockOutTime = row
            ? getDateTime(
                updatedEndDate,
                row?.endHour,
                row?.endMinute,
                row?.endPeriod
              )
            : "";
          // 🟡 Map duties for this visit
          const duties =
            data?.duties?.length > 0
              ? data?.duties
                  ?.map((duty) => {
                    const dutyKey = `${duty.POCTaskCode}_${DayNameFromISOString(
                      visit?.VisitDate
                    )}`;
                    const status = formData[dutyKey];
                    if (status) {
                      return {
                        [duty.POCTaskCode]: status,
                      };
                    }
                    return null;
                  })
                  .filter(Boolean)
              : []; // Remove nulls (undefined duties)

          return {
            VisitId: visit.VisitID,
            VisitDate: visitDate,
            ClockInTime: clockInTime,
            ClockOutTime: clockOutTime,
            CaregiverSignature: caregiverSignature,
            PatientSignature: patientSignature,
            Duties: duties,
            ReasonNotClockingInOut: selectedReason,
            CoordinatorID: visit.CoordinatorID,
            AllowReasonForNoSignature: allowReasonForNoSignature,
            NoSignatureReasonText: noSignatureReason,
            NoSignatureReason: data?.customizationFields?.NoSignatureReason,
            CaregiverID: visit.CaregiverID,
            TotalHours: (() => {
              const start = watchedRows?.[i];
              const end = watchedRows?.[i];
              if (start && end) {
                const startMin = convertTo24HourTime(
                  start.startHour,
                  start.startMinute,
                  start.startPeriod
                );
                const endMin = convertTo24HourTime(
                  end.endHour,
                  end.endMinute,
                  end.endPeriod
                );
                return calculateTotalHours(startMin, endMin);
              }
              return "0:00";
            })(),
          };
        });

        const payload = {
          timesheets: formattedTimesheets,
        };

        await dispatch(
          TimesheetGroupStore({
            formData: payload,
            id,
            buttonKey: `group_timesheet-${id}`,
            headers: {
              "x-guest-access": true,
            },
          })
        )
          .unwrap()
          .then(() => {
            navigate(`/group-visit`);
          }); // Redux action for update
      }
    }
  };

  // Debounce function
  const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
      const handler = setTimeout(() => {
        setDebouncedValue(value);
      }, delay);

      return () => {
        clearTimeout(handler);
      };
    }, [value, delay]);

    return debouncedValue;
  };

  // Language state
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("selectedLanguage") || "";
  });

  const debouncedLanguage = useDebounce(language, 300);

  useEffect(() => {
    localStorage.setItem("selectedLanguage", debouncedLanguage);

    const googleSelect = document.querySelector(".goog-te-combo");
    if (googleSelect && googleSelect.value !== debouncedLanguage) {
      googleSelect.value = debouncedLanguage;
      googleSelect.dispatchEvent(new Event("change"));
    }
  }, [debouncedLanguage]);
  useEffect(() => {
    let mounted = true;

    const safeInit = () => {
      if (!mounted) return;

      try {
        if (window.google && window.google.translate) {
          // Clear previous instances
          const existing = document.querySelector(
            "#google_translate_element .skiptranslate"
          );
          if (existing) {
            existing.remove();
          }

          new window.google.translate.TranslateElement(
            {
              pageLanguage: "",
              layout:
                window.google.translate.TranslateElement.InlineLayout
                  .HORIZONTAL,
              autoDisplay: false,
            },
            "google_translate_element"
          );
        }
      } catch (error) {
        console.warn("Google Translate init failed:", error);
      }
    };

    if (!document.querySelector("#google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;

      window.googleTranslateElementInit = safeInit;

      script.onload = () => {
        if (mounted) safeInit();
      };

      document.body.appendChild(script);
    } else {
      safeInit();
    }

    return () => {
      mounted = false;
      window.googleTranslateElementInit = null;
    };
  }, []);
  //ReviewNotes:-P1- Testing Why it is not working
  useEffect(() => {
    if (location.pathname?.split("/")?.[1] != "group-t") {
      localStorage.removeItem("selectedLanguage");
    }
  }, [location.pathname]);

  useEffect(() => {
    const translateContainer = document.getElementById(
      "google_translate_element"
    );
    if (translateContainer) {
      // Clear any existing content
      translateContainer.innerHTML = "";
    }
  }, []);

  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const handleCloseSignatureErrorModal = () => setSignatureError("");

  return (
    <>
      <EditRequestModel
        sendIVRClockIn={sendIVRClockIn}
        sendIVRClockOut={sendIVRClockOut}
        onLoadAPI={groupTimesheetData}
        visitId={visitId}
      />
      <ErrorBoundary>
        <div id="google_translate_element"></div>
      </ErrorBoundary>
      {loading ? (
        <Loader />
      ) : (
        <div className="w-[90%] mx-auto">
          <div className="container-fluid"></div>
          <div className="container-fluid bg-white">
            <div className="mt-20">
              <div
                className={`grid grid-cols-2 relative gap-3 flex-wrap   ${
                  role != "guest_timesheet_user"
                    ? "justify-content-end !pt-3"
                    : "sm:!p-0 "
                }`}
              >
                {role == "guest_timesheet_user" && (
                  <div className="sm:col-span-1 col-span-2 flex items-center justify-center sm:justify-start gap-3">
                    <button
                      data-bs-toggle="modal"
                      data-bs-target="#needHelpModal"
                      className="bg-success-new p-2 pt0 text-3xl z-10  sm:static text-white text-center w-[60px] rounded-b-full top-[0px] left-[5px] max-sm:right-[10px]"
                    >
                      <span className="text-xs block">
                        Need <br></br> Help
                      </span>
                      <i className="ri-question-line  label-icon align-middle mt-1"></i>
                    </button>

                    <a
                      href={`/group-visit`}
                      // data-bs-toggle="modal"
                      // data-bs-target="#needHelpModal"
                      className="bg-primary-new p-2 pt0 text-3xl z-10  sm:static text-white text-center w-[60px] rounded-b-full top-[0px] left-[5px] max-sm:right-[10px]"
                    >
                      <span className="text-xs block">More Visits</span>
                      <i className="ri-eye-line label-icon align-middle mt-1"></i>
                    </a>
                  </div>
                )}
                <div
                  className={`${
                    role != "guest_timesheet_user"
                      ? "col-span-2"
                      : "sm:col-span-1 col-span-2 "
                  } flex items-center justify-center sm:justify-end`}
                >
                  <div
                    className={`language-select w-[200px] ${
                      role != "guest_timesheet_user" && "ms-auto"
                    } `}
                  >
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="notranslate form-select border p-2 rounded"
                    >
                      <option className="notranslate" value="en">
                        Select Language
                      </option>
                      <option className="notranslate" value="zh-CN">
                        Chinese
                      </option>
                      <option className="notranslate" value="en">
                        English
                      </option>
                      <option className="notranslate" value="fr">
                        French
                      </option>
                      <option className="notranslate" value="de">
                        German
                      </option>
                      <option className="notranslate" value="ru">
                        Russian
                      </option>
                      <option className="notranslate" value="es">
                        Spanish
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              {data?.Logobase64 && (
                <div className="row">
                  <div className="col-xl-12 justify-center flex">
                    <div className="text-center mt-2 mb-4">
                      <span className="logo-lg">
                        <img
                          src={data?.Logobase64}
                          className="h-[80px] w-[200px] object-contain"
                          alt="logo"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <form action="" onSubmit={handleSubmit(onSubmit)}>
                <div className="row">
                  <div className="col-xl-12">
                    <div className="card mb-3 h-inherit">
                      <div className="table-responsive">
                        <table className="table table-striped align-middle mb-0 certified-table table-bordered">
                          <thead className="table-light sticky top-[-1px]">
                            <tr>
                              <th width="33.33%" className="text-center">
                                Client Name
                              </th>
                              <th width="33.33%" className="text-center">
                                Caregiver Name
                              </th>
                              <th width="33.33%" className="text-center">
                                Client Address
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="align-middle text-center">
                                <div>
                                  <h5 className="text-[13px] font-semibold !py-[15px] border-bottom md:hidden">
                                    Client Name
                                  </h5>
                                  <span>
                                    {UCWords(data?.data?.[0]?.PatientName)}
                                  </span>
                                </div>
                              </td>
                              <td className="align-middle text-center">
                                <div>
                                  <h5 className="text-[13px] font-semibold !py-[15px] border-bottom md:hidden">
                                    Caregiver Name
                                  </h5>
                                  <span>
                                    {UCWords(data?.data?.[0]?.CaregiverName)}
                                  </span>
                                </div>
                              </td>
                              <td className="align-middle text-center">
                                <div>
                                  <h5 className="text-[13px] font-semibold !py-[15px] border-bottom md:hidden">
                                    Client Address
                                  </h5>
                                  <span>
                                    {data?.data?.[0]?.PatientAddress
                                      ? data?.data?.[0]?.PatientAddress
                                      : "N/A"}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
                {data?.customizationFields?.GeneralInstructionTextArea &&
                data?.customizationFields?.GeneralInstruction ? (
                  <div className="row">
                    <div className="col-xl-12">
                      <div className="card p-2 mb-2 h-inherit general-instructions">
                        <div className="card-body p-2">
                          <h4 className="mb-2 text-dark">
                            General Instructions
                          </h4>
                          <div
                            dangerouslySetInnerHTML={{
                              __html:
                                data?.customizationFields
                                  ?.GeneralInstructionTextArea,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}

                <div className="table-responsive mb-3 mt-2">
                  <table className="table table-striped align-middle mb-0 certified-table table-bordered">
                    <thead className="table-light">
                      <tr className="bg-green">
                        <th width="20%" className="text-center" />
                        <th
                          width="8%"
                          className="text-center"
                          data-tooltip="Date (M/D/YY)"
                        >
                          Date (M/D/YY)
                        </th>
                        <th
                          width="8%"
                          className="text-center"
                          data-tooltip="Date (M/D/YY)"
                        >
                          Scheduled Start Date/Time
                        </th>
                        <th
                          width="8%"
                          className="text-center"
                          data-tooltip="Date (M/D/YY)"
                        >
                          Scheduled End Date/Time
                        </th>
                        <th
                          className="text-center"
                          data-tooltip="Start Time (AM/PM)"
                        >
                          Start Time (AM/PM)
                        </th>
                        <th
                          className="text-center"
                          data-tooltip="End Time (AM/PM)"
                        >
                          End Time (AM/PM)
                        </th>
                        <th className="text-center" data-tooltip="Total">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {data?.data?.map((item, i) => {
                        return (
                          <tr key={i + 1}>
                            <td
                              width="200"
                              valign="middle"
                              className="text-center fs-12 fw-bold text-uppercase"
                            >
                              I certify that the hours represent the hours
                              worked daily.
                            </td>

                            <td valign="middle" className="text-center">
                              <h5 className="md:hidden fs-12">Date (M/D/YY)</h5>
                              {DateFromISOString(item?.VisitDate)}
                            </td>
                            <td valign="middle" className="text-center">
                              <h5 className="md:hidden fs-12">
                                Scheduled Start Date/Time
                              </h5>
                              {DateFromISOString(item?.ScheduledStartTime)}
                              <br />
                              {TimeFromISOString(item?.ScheduledStartTime)}
                            </td>
                            <td valign="middle" className="text-center">
                              <h5 className="md:hidden fs-12">
                                Scheduled End Date/Time
                              </h5>
                              {DateFromISOString(item?.ScheduledEndTime)} <br />
                              {TimeFromISOString(item?.ScheduledEndTime)}
                            </td>

                            <td className="text-center" valign="middle">
                              <h5 className="md:hidden fs-12">
                                Start Time (AM/PM)
                              </h5>
                              <div className="flex flex-wrap justify-center mb-2 gap-1.5">
                                <Controller
                                  name={`rows.${i}.startHour`}
                                  control={control}
                                  render={({ field }) => (
                                    <select
                                      className="form-select w-[80px] py-1 px-2 max-w-[60px]"
                                      {...field}
                                      disabled={
                                        (item?.IVRCallInRequested == null ||
                                          item?.IVRCallInRequested == 1 ||
                                          item?.IVRCallInRequested == 3) &&
                                        item?.VisitStartTime &&
                                        true
                                      }
                                    >
                                      {hoursTime.map((hour) => (
                                        <option key={hour} value={hour}>
                                          {hour}
                                        </option>
                                      ))}
                                    </select>
                                  )}
                                />
                                <Controller
                                  name={`rows.${i}.startMinute`}
                                  control={control}
                                  render={({ field }) => (
                                    <select
                                      className="form-select w-[80px] py-1 px-2 max-w-[60px]"
                                      {...field}
                                      disabled={
                                        (item?.IVRCallInRequested == null ||
                                          item?.IVRCallInRequested == 1 ||
                                          item?.IVRCallInRequested == 3) &&
                                        item?.VisitStartTime &&
                                        true
                                      }
                                    >
                                      {minTime.map((min) => (
                                        <option key={min} value={min}>
                                          {min}
                                        </option>
                                      ))}
                                    </select>
                                  )}
                                />
                                <div className="flex border border-red-600 rounded-md overflow-hidden">
                                  <Controller
                                    name={`rows.${i}.startPeriod`}
                                    control={control}
                                    render={({ field }) => (
                                      <div className="flex  border border-red-600 rounded-md overflow-hidden">
                                        <button
                                          type="button"
                                          className={`btn text-center py-1 px-2 text-sm font-semibold ${
                                            field.value === "AM"
                                              ? "!bg-red-600 !text-white"
                                              : "bg-white text-black"
                                          }`}
                                          onClick={() => field.onChange("AM")}
                                          disabled={
                                            (item?.IVRCallInRequested == null ||
                                              item?.IVRCallInRequested == 1 ||
                                              item?.IVRCallInRequested == 3) &&
                                            item?.VisitStartTime &&
                                            true
                                          }
                                        >
                                          AM
                                        </button>
                                        <button
                                          type="button"
                                          className={`btn text-center py-1 px-2 text-sm font-semibold ${
                                            field.value === "PM"
                                              ? "!bg-red-600 !text-white"
                                              : "bg-white text-black"
                                          }`}
                                          onClick={() => field.onChange("PM")}
                                          disabled={
                                            (item?.IVRCallInRequested == null ||
                                              item?.IVRCallInRequested == 1 ||
                                              item?.IVRCallInRequested == 3) &&
                                            item?.VisitStartTime &&
                                            true
                                          }
                                        >
                                          PM
                                        </button>
                                      </div>
                                    )}
                                  />
                                </div>
                                {data?.customizationFields
                                  ?.DisableEditRequestFlag &&
                                  (item?.IVRCallInRequested == null &&
                                  item?.VisitStartTime ? (
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-sm"
                                      data-bs-toggle="modal"
                                      data-bs-target="#send-request-modal"
                                      onClick={() => {
                                        setSendIVRClockIn(1),
                                          setVisitId(item.VisitID);
                                      }}
                                    >
                                      <i
                                        className="ri-pencil-line label-icon align-middle"
                                        data-tooltip="Request Edit"
                                      ></i>
                                    </button>
                                  ) : item?.IVRCallInRequested == 1 &&
                                    item?.VisitStartTime ? (
                                    <button
                                      type="button"
                                      className="btn btn-success btn-sm"
                                      disabled
                                    >
                                      Already Requested
                                    </button>
                                  ) : item?.IVRCallInRequested == 3 ? (
                                    <div className="flex items-center justify-center mt-1 relative">
                                      <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                                        Rejected
                                      </span>

                                      <Typography
                                        component="span"
                                        sx={{
                                          display: "inline-block",
                                          marginLeft: "4px",
                                        }}
                                        aria-owns={
                                          open
                                            ? "mouse-over-popover"
                                            : undefined
                                        }
                                        aria-haspopup="true"
                                        onMouseEnter={handlePopoverOpen}
                                        onMouseLeave={handlePopoverClose}
                                      >
                                        <i className="ri-information-2-fill fs-4 text-red-500"></i>
                                      </Typography>

                                      <Popover
                                        id="mouse-over-popover"
                                        sx={{ pointerEvents: "none" }}
                                        open={open}
                                        anchorEl={anchorEl}
                                        anchorOrigin={{
                                          vertical: "bottom",
                                          horizontal: "left",
                                        }}
                                        transformOrigin={{
                                          vertical: "top",
                                          horizontal: "left",
                                        }}
                                        onClose={handlePopoverClose}
                                        disableRestoreFocus
                                      >
                                        <Typography
                                          sx={{
                                            p: 1,
                                            fontSize: "12px",
                                            backgroundColor: "#ef4444",
                                            color: "#fff",
                                            maxWidth: "300px",
                                          }}
                                        >
                                          <span className="font-semibold">
                                            Reason:{" "}
                                          </span>
                                          {item?.IVRCallInComment}
                                        </Typography>
                                      </Popover>
                                    </div>
                                  ) : (
                                    ""
                                  ))}
                              </div>

                              {/* <p className="text-center mt-2">04/27/2025</p> */}
                            </td>

                            <td className="text-center" valign="middle">
                              <h5 className="md:hidden fs-12">
                                End Time (AM/PM)
                              </h5>
                              <div className="flex flex-wrap justify-center mb-2 gap-1.5">
                                <Controller
                                  name={`rows.${i}.endHour`}
                                  control={control}
                                  render={({ field }) => (
                                    <select
                                      className="form-select w-[80px] py-1 px-2 max-w-[60px]"
                                      {...field}
                                      disabled={
                                        (item?.IVRCallOutRequested == null ||
                                          item?.IVRCallOutRequested == 1 ||
                                          item?.IVRCallOutRequested == 3) &&
                                        item?.VisitEndTime &&
                                        true
                                      }
                                    >
                                      {hoursTime.map((hour) => (
                                        <option key={hour} value={hour}>
                                          {hour}
                                        </option>
                                      ))}
                                    </select>
                                  )}
                                />
                                <Controller
                                  name={`rows.${i}.endMinute`}
                                  control={control}
                                  render={({ field }) => (
                                    <select
                                      className="form-select w-[80px] py-1 px-2 max-w-[60px]"
                                      {...field}
                                      disabled={
                                        (item?.IVRCallOutRequested == null ||
                                          item?.IVRCallOutRequested == 1 ||
                                          item?.IVRCallOutRequested == 3) &&
                                        item?.VisitEndTime &&
                                        true
                                      }
                                    >
                                      {minTime.map((min) => (
                                        <option key={min} value={min}>
                                          {min}
                                        </option>
                                      ))}
                                    </select>
                                  )}
                                />
                                <div className="flex border border-red-600 rounded-md overflow-hidden">
                                  <Controller
                                    name={`rows.${i}.endPeriod`}
                                    control={control}
                                    render={({ field }) => (
                                      <div className="flex border  border-red-600 rounded-md overflow-hidden ">
                                        <button
                                          type="button"
                                          className={`btn text-center py-1  px-2 text-sm font-semibold ${
                                            field.value === "AM"
                                              ? "!bg-red-600 text-white"
                                              : "!bg-white text-black"
                                          }`}
                                          onClick={() => field.onChange("AM")}
                                          disabled={
                                            (item?.IVRCallOutRequested ==
                                              null ||
                                              item?.IVRCallOutRequested == 1 ||
                                              item?.IVRCallOutRequested == 3) &&
                                            item?.VisitEndTime &&
                                            true
                                          }
                                        >
                                          AM
                                        </button>
                                        <button
                                          type="button"
                                          className={`btn text-center py-1  px-2 text-sm font-semibold ${
                                            field.value === "PM"
                                              ? "!bg-red-600 text-white"
                                              : "!bg-white text-black"
                                          }`}
                                          onClick={() => field.onChange("PM")}
                                          disabled={
                                            (item?.IVRCallOutRequested ==
                                              null ||
                                              item?.IVRCallOutRequested == 1 ||
                                              item?.IVRCallOutRequested == 3) &&
                                            item?.VisitEndTime &&
                                            true
                                          }
                                        >
                                          PM
                                        </button>
                                      </div>
                                    )}
                                  />
                                </div>
                                {data?.customizationFields
                                  ?.DisableEditRequestFlag &&
                                  (item?.IVRCallOutRequested == null &&
                                  item?.VisitEndTime ? (
                                    <button
                                      type="button"
                                      className="btn btn-primary btn-sm"
                                      data-bs-toggle="modal"
                                      data-bs-target="#send-request-modal"
                                      onClick={() => {
                                        setSendIVRClockOut(1),
                                          setVisitId(item.VisitID);
                                      }}
                                    >
                                      <i
                                        className="ri-pencil-line label-icon align-middle"
                                        data-tooltip="Request Edit"
                                      ></i>
                                    </button>
                                  ) : item?.IVRCallOutRequested == 1 &&
                                    item?.VisitEndTime ? (
                                    <button
                                      type="button"
                                      className="btn btn-success btn-sm"
                                      disabled
                                    >
                                      Already Requested
                                    </button>
                                  ) : item?.IVRCallOutRequested == 3 ? (
                                    <div className="flex items-center justify-center mt-1 relative">
                                      <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                                        Rejected
                                      </span>

                                      <Typography
                                        component="span"
                                        sx={{
                                          display: "inline-block",
                                          marginLeft: "4px",
                                        }}
                                        aria-owns={
                                          open
                                            ? "mouse-over-popover"
                                            : undefined
                                        }
                                        aria-haspopup="true"
                                        onMouseEnter={handlePopoverOpen}
                                        onMouseLeave={handlePopoverClose}
                                      >
                                        <i className="ri-information-2-fill fs-4 text-red-500"></i>
                                      </Typography>

                                      <Popover
                                        id="mouse-over-popover"
                                        sx={{
                                          pointerEvents: "none",
                                          display: "inline-block",
                                        }}
                                        open={open}
                                        anchorEl={anchorEl}
                                        anchorOrigin={{
                                          vertical: "bottom",
                                          horizontal: "left",
                                        }}
                                        transformOrigin={{
                                          vertical: "top",
                                          horizontal: "left",
                                        }}
                                        onClose={handlePopoverClose}
                                        disableRestoreFocus
                                        disablePortal={false} // ensure portal is enabled
                                      >
                                        <Typography
                                          sx={{
                                            p: 1,
                                            fontSize: "12px",
                                            backgroundColor: "#ef4444",
                                            color: "#fff",
                                            maxWidth: "300px",
                                          }}
                                        >
                                          <span className="font-semibold">
                                            Reason:{" "}
                                          </span>
                                          {item?.IVRCallOutComment}
                                        </Typography>
                                      </Popover>
                                    </div>
                                  ) : (
                                    ""
                                  ))}
                              </div>
                            </td>

                            <td className="text-center" valign="middle">
                              <h5 className="md:hidden fs-12">Total</h5>
                              <p>
                                {(() => {
                                  const start = watchedRows?.[i];
                                  const end = watchedRows?.[i];
                                  if (start && end) {
                                    const startMin = convertTo24HourTime(
                                      start.startHour,
                                      start.startMinute,
                                      start.startPeriod
                                    );
                                    const endMin = convertTo24HourTime(
                                      end.endHour,
                                      end.endMinute,
                                      end.endPeriod
                                    );
                                    return calculateTotalHours(
                                      startMin,
                                      endMin
                                    );
                                  }
                                  return "";
                                })()}
                              </p>
                              {/* Static text instead of function call */}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <h4 className="fs-20 fw-bold flex items-center">
                  <label htmlFor="" className="text-[#f06548] mr-1">
                    *
                  </label>{" "}
                  Duties
                </h4>
                <div
                  className={`table-responsive pb-2 max-h-[300px] max-md:max-h-none   groupTimesheet`}
                >
                  <table className="table table-striped align-middle mb-0 service-table table-bordered">
                    <thead className="table-light sticky top-[-1px] bg-[#f4e5e5]">
                      <tr className="bg-green">
                        <th rowSpan={2} width="6%" className="py-1 text-center">
                          Code
                        </th>
                        <th rowSpan={2} className="text-start py-1">
                          Name
                        </th>
                        <th rowSpan={2} className="text-start py-1">
                          Category
                        </th>
                        {data?.data?.map((item, index) => {
                          return (
                            <th
                              colSpan={2}
                              className="text-center py-1  md:border-r-gray-400"
                            >
                              {DayNameFromISOString(item?.VisitDate)}
                            </th>
                          );
                        })}
                      </tr>
                      <tr>
                        {data?.data?.map((item, index) => (
                          <React.Fragment key={index}>
                            <th
                              width="2%"
                              className="text-center py-1"
                              data-tooltip="Completed"
                            >
                              C
                            </th>
                            <th
                              width="2%"
                              className="text-center py-1 md:border-r-gray-400"
                              data-tooltip="Client Refused"
                            >
                              C R
                            </th>
                          </React.Fragment>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data?.duties?.length > 0 ? (
                        data?.duties?.map((duties, dutyIndex) => {
                          return (
                            <tr key={dutyIndex}>
                              <td data-label="Code">{duties.POCTaskCode}</td>
                              <td data-label="Name">{duties.Duty}</td>
                              <td data-label="Name">{duties.Category}</td>

                              {/* Map over each date for this duty */}
                              {data?.data?.map((item, dateIndex) => {
                                // Unique name for each duty + date combination
                                const weekDayName = DayNameFromISOString(
                                  item?.VisitDate
                                ); // e.g. Mon
                                const radioName = `${duties?.POCTaskCode}_${weekDayName}`; // e.g. 101_Mon

                                const selectedValue = watch(radioName);

                                return (
                                  <React.Fragment key={dateIndex}>
                                    {/* C Radio */}
                                    <td className="text-center max-md:w-[16.666%]">
                                      <input
                                        type="radio"
                                        value="Complete"
                                        {...register(radioName)}
                                        disabled={
                                          (item?.IVRCallOutRequested == 1 &&
                                            item?.VisitEndTime) ||
                                          (item?.IVRCallInRequested == 1 &&
                                            item?.VisitStartTime)
                                        }
                                        checked={selectedValue === "Complete"}
                                        onChange={() =>
                                          setValue(radioName, "Complete")
                                        }
                                        className="form-check-input"
                                      />
                                    </td>

                                    {/* CR Radio */}
                                    <td className="text-center max-md:w-[16.666%] md:border-r-gray-400">
                                      <input
                                        type="radio"
                                        value="Client Refused"
                                        {...register(radioName)}
                                        checked={
                                          selectedValue === "Client Refused"
                                        }
                                        disabled={
                                          (item?.IVRCallOutRequested == 1 &&
                                            item?.VisitEndTime) ||
                                          (item?.IVRCallInRequested == 1 &&
                                            item?.VisitStartTime)
                                        }
                                        onChange={() =>
                                          setValue(radioName, "Client Refused")
                                        }
                                        className="form-check-input"
                                      />
                                    </td>
                                  </React.Fragment>
                                );
                              })}
                            </tr>
                          );
                        })
                      ) : data?.duties?.message ? (
                        <tr>
                          <td
                            colSpan={data?.data?.length + 3 + 2}
                            className="text-center"
                          >
                            {data?.duties?.message}
                          </td>
                        </tr>
                      ) : (
                        <NoDataFound
                          colSpan={
                            data?.data?.length > 0 ? data?.data?.length + 3 : 3
                          }
                        />
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="row mt-2 align-items-center sm:justify-start justify-center pb-1">
                  <div className="col-auto">
                    <div className="text-center">
                      <p className="text-start fw-bold mb-0">
                        <label htmlFor="" className="fs-20 text-[#f06548] mr-1">
                          *
                        </label>
                        Reason for not clocking in/ out:{" "}
                      </p>
                    </div>
                  </div>

                  <div className="col-auto">
                    <div className="text-center">
                      <div className="form-select-new">
                        <select
                          className="form-select"
                          name="ReasonNotClockingInOut"
                          aria-label="Default select example"
                          value={selectedReason}
                          onChange={(e) => setSelectedReason(e.target.value)}
                        >
                          <option value="">Select Reason</option>
                          {data?.reasons?.map((item) => (
                            <option key={item.Id} value={item.Id}>
                              {item.ReasonName}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  {apiErrors?.[0]?.ReasonNotClockingInOut && (
                    <div className="col-auto p-0">
                      {" "}
                      <p className="invalid-feedback mt-0 block leading-[normal]">
                        {apiErrors?.[0]?.ReasonNotClockingInOut}
                      </p>
                    </div>
                  )}
                </div>
                <div className="row">
                  <div className="col-xl-12">
                    <div className="card mb-2 h-inherit">
                      <div className="card-body p-2">
                        <div className="table-responsive">
                          <table className="table table-striped align-middle mb-0 table-bordered  certified-table certified-table-signature">
                            <thead className="table-light">
                              <tr className="bg-green">
                                <th
                                  width="50%"
                                  className="text-center"
                                  data-tooltip="Caregiver"
                                >
                                  <label
                                    htmlFor=""
                                    className="text-[#f06548] mr-1"
                                  >
                                    *
                                  </label>
                                  Caregiver
                                </th>
                                <th
                                  width="50%"
                                  className="text-center"
                                  data-tooltip="Client"
                                >
                                  <div className="flex">
                                    <div className="col"></div>
                                    <div className="col">
                                      <label
                                        htmlFor=""
                                        className="text-[#f06548] mr-1"
                                      >
                                        *
                                      </label>
                                      Client
                                    </div>
                                    <div className="col ">
                                      {data?.customizationFields
                                        ?.NoSignatureReason && (
                                        <label
                                          htmlFor="allowReasonForNoSignature"
                                          className="  flex items-center justify-end font-semibold me-2 text-nowrap gap-2 mb-0"
                                        >
                                          <input
                                            type="checkbox"
                                            onChange={(e) =>
                                              setAllowReasonForNoSignature(
                                                e.target.checked
                                              )
                                            }
                                            id="allowReasonForNoSignature"
                                            checked={allowReasonForNoSignature}
                                            className="form-check-input mt-0"
                                          />
                                          No Signature
                                        </label>
                                      )}
                                    </div>
                                  </div>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="text-center">
                                  <h5 className="md:hidden fs-16 fw-semibold">
                                    <label
                                      htmlFor=""
                                      className="text-[#f06548] mr-1"
                                    >
                                      *
                                    </label>
                                    Caregiver
                                  </h5>

                                  <div className="mt-1">
                                    <GroupTimesheetSignature
                                      onSave={setCaregiverSignature}
                                      setSignatureError={setSignatureError}
                                      isDisabled={isDisabled}
                                      dataName={"CaregiverSignature"}
                                      errorSignatureMessage={
                                        errorSignatureMessage
                                      }
                                    />
                                    {apiErrors?.[0]?.CaregiverSignature && (
                                      <p className="invalid-feedback block leading-[normal]">
                                        {apiErrors?.[0]?.CaregiverSignature}
                                      </p>
                                    )}
                                  </div>
                                </td>
                                <td className="text-center content-baseline">
                                  <h5 className="bg-light md:hidden">
                                    <div className="flex items-center">
                                      <div className="col"></div>
                                      <div className="col flex justify-center">
                                        <label
                                          htmlFor=""
                                          className="text-[#f06548] mr-1"
                                        >
                                          *
                                        </label>
                                        <span className="fs-16 bg-transparent p-0 fw-semibold">
                                          Client
                                        </span>
                                      </div>
                                      <div className="col">
                                        {data?.customizationFields
                                          ?.NoSignatureReason && (
                                          <label
                                            htmlFor="allowReasonForNoSignature"
                                            className="  flex items-center justify-end me-2 text-nowrap gap-2 mb-0"
                                          >
                                            <input
                                              type="checkbox"
                                              onChange={(e) =>
                                                setAllowReasonForNoSignature(
                                                  e.target.checked
                                                )
                                              }
                                              id="allowReasonForNoSignature"
                                              checked={
                                                allowReasonForNoSignature
                                              }
                                              className="form-check-input mt-0"
                                            />
                                            No Signature
                                          </label>
                                        )}
                                      </div>
                                    </div>
                                  </h5>

                                  <div className="mt-1  ">
                                    {allowReasonForNoSignature ? (
                                      <div className="text-start">
                                        <label
                                          htmlFor=""
                                          className="form-label mb-0"
                                        >
                                          Reason for No Signature{" "}
                                          <span className="text-danger">*</span>
                                        </label>
                                        <textarea
                                          name=""
                                          rows={4}
                                          value={noSignatureReason}
                                          onChange={(e) =>
                                            setNoSignatureReason(e.target.value)
                                          }
                                          placeholder="Reason for No Signature"
                                          className={`w-100 h-[180px] mt-1 rounded-0 bg-white px-3 py-2 border ${
                                            apiErrors?.[0]
                                              ?.NoSignatureReasonText &&
                                            "is-invalid"
                                          } `}
                                          id=""
                                        ></textarea>
                                        {apiErrors?.[0]
                                          ?.NoSignatureReasonText && (
                                          <p className="invalid-feedback block leading-[normal]">
                                            {
                                              apiErrors?.[0]
                                                ?.NoSignatureReasonText
                                            }
                                          </p>
                                        )}
                                      </div>
                                    ) : (
                                      <>
                                        <GroupTimesheetSignature
                                          onSave={setPatientSignature}
                                          setSignatureError={setSignatureError}
                                          isDisabled={isDisabled}
                                          dataName={"PatientSignature"}
                                          errorSignatureMessage={
                                            errorSignatureMessage
                                          }
                                        />
                                        {apiErrors?.[0]?.PatientSignature && (
                                          <p className="invalid-feedback block leading-[normal]">
                                            {apiErrors?.[0]?.PatientSignature}
                                          </p>
                                        )}
                                      </>
                                    )}
                                  </div>
                                </td>
                              </tr>
                              {/* {data?.customizationFields?.NoSignatureReason && (
                                <tr>
                                  <td className=""></td>
                                  <td>
                                    <div className=" flex flex-col gap-2">
                                    
                                     
                                    </div>
                                  </td>
                                </tr>
                              )} */}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* <div data-name="Signature">
                  {signatureError && (
                    <p className="invalid-feedback text-center block leading-[normal]">
                      {signatureError}
                    </p>
                  )}
                </div> */}
                <SignatureErrorModal
                  error={signatureError}
                  onClose={handleCloseSignatureErrorModal}
                />
                {(data?.data?.[0]?.IVRCallOutRequested == 1 &&
                  data?.data?.[0]?.VisitEndTime) ||
                (data?.data?.[0]?.IVRCallInRequested == 1 &&
                  data?.data?.[0]?.VisitStartTime) ? (
                  ""
                ) : (
                  <div className="row py-3">
                    <div className="col-xl-12">
                      <div className="text-center">
                        <button
                          type="submit"
                          id="FormSubmitSubmit"
                          name="submit"
                          className="btn btn-primary"
                          disabled={
                            btnLoader ||
                            !Array.isArray(data?.duties) ||
                            data?.duties.length === 0
                          }
                        >
                          {btnLoader ? (
                            <div className="flex items-center gap-2">
                              <div
                                className="spinner-border h-[15px] w-[15px] text-light"
                                role="status"
                              >
                                <span className="sr-only">Loading...</span>
                              </div>
                              Submit
                            </div>
                          ) : (
                            "Submit"
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
