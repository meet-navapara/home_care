import React, { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import {
  GetAuditLogData,
  GetChatTemplates,
  GetNoteTemplates,
  GetRejectTimesheetTemplates,
  GetSingleTimesheet,
  TimesheetGetNotes,
  TimeSheetMgmtChatView,
  TimeSheetMgmtClear,
  TimeSheetMgmtMarkAsComplete,
  TimeSheetMgmtDataView,
  TimeSheetMgmtViewStore,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import moment from "moment";
import { Controller, useForm } from "react-hook-form";
import Loader from "../../../../Utility/Loader/Loader";
import useMediaQuery from "../../../../Utility/MediaQuery/useMediaQuery";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import EditRequestModel from "./EditRequestModel";
import TimesheetSignature from "./TimesheetSignature";
import { Popover, Typography } from "@mui/material";

import NeedHelpModal from "./NeedHelpModal";
import { FaEnvelopeOpenText, FaExclamationCircle } from "react-icons/fa";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { jwtDecode } from "jwt-decode";
import { SignatureErrorModal } from "./SignatureErrorModal";
import TimesheetHHAPush from "../TimesheetDigitalSystem/TimesheetHHAPush";
import TimesheetSend from "../TimesheetDigitalSystem/TimesheetSend";
import TimesheetSendMail from "../TimesheetDigitalSystem/TimesheetSendMail";
import TimesheetSendMailPDF from "../TimesheetDigitalSystem/TimesheetSendMailPDF";
import AddTimesheetNoteModal from "../TimesheetDigitalSystem/AddTimesheetNoteModal";
import TimesheetChat from "../TimesheetDigitalSystem/TimesheetChat/TimesheetChat";
import TimesheetClearModal from "../TimesheetDigitalSystem/TimesheetClearModal";
import TimesheetMarkAsCompletedModal from "../TimesheetDigitalSystem/TimesheetMarkAsCompletedModal";
import AuditLogModal from "../TimesheetDigitalSystem/AuditLogModal";
import PrintPage from "../PrintPage";
import { time } from "framer-motion";
import _ from "lodash";
import { DBCheckConfigure } from "../../../../Redux/Thunks/AuthThunks";
import { removePermission } from "../../../../Redux/Slices/AuthSlice";
import RejectTimesheetModal from "../TimesheetDigitalSystem/RejectTimesheetModal";
import { UCWords } from "../../../../Utility/UCWords/UCWords";

// ReviewNotes:- P0 - Date format Move in Utility file

export default function TimesheetManagementView() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const { control, watch, reset, handleSubmit } = useForm({
    defaultValues: {
      startHour: "00",
      startMinute: "00",
      startPeriod: "AM",
      endHour: "00",
      endMinute: "00",
      endPeriod: "AM",
    },
  });

  const { id } = useParams();

  // Original timestamp

  const isTab = useMediaQuery("(max-width: 768px)");
  const isMobile = useMediaQuery("(max-width: 500px)");
  const data = useSelector((state) => state?.timesheet?.selectedData?.data);
  let dataView = useSelector((state) => state?.timesheet?.selectedData);

  const loading = useSelector(
    (state) => state?.timesheet?.loading?.TimeSheetMgmtDataView
  );

  const btnLoader = useSelector(
    (state) => state?.apiStatus?.loading?.[`view-store-${id}`]
  );

  let errorMessage = useSelector((state) => state?.apiStatus?.error);

  const [timesheetData, setTimesheetData] = useState("");
  const [selectedCheck, setSelectedCheck] = useState({});
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedReason, setSelectedReason] = useState(""); // State for selected reason
  const [signatureError, setSignatureError] = useState("");
  const [dutiesError, setDutiesError] = useState("");
  const token = JSON.parse(localStorage.getItem("authToken"))?.access_token;

  const [showSuccess, setShowSuccess] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);

  const [sendIVRClockIn, setSendIVRClockIn] = useState(0);
  const [sendIVRClockOut, setSendIVRClockOut] = useState(0);
  const [IVRCallInRequestedReason, setIVRCallInRequestedReason] =
    useState(false);
  const [IVRCallOutRequestedReason, setIVRCallOutRequestedReason] =
    useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [allowReasonForNoSignature, setAllowReasonForNoSignature] =
    useState(false);
  const [noSignatureReason, setNoSignatureReason] = useState("");

  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  useEffect(() => {
    const getNewToken =
      JSON.parse(localStorage.getItem("authToken"))?.role === "System";
    const guestToken =
      JSON.parse(localStorage.getItem("authToken"))?.role ===
      "guest_timesheet_user";
    if ((!token && !guestToken) || getNewToken) {
      navigate(`/guest-login/${id}`);
    }
  }, [dispatch, id]);

  //ReviewNotes:- P1 - Test this function
  useEffect(() => {
    if (errorMessage || signatureError || dutiesError) {
      const signError = {
        Signature: signatureError,
        Duties: dutiesError,
      };
      const filteredSignError = Object.fromEntries(
        Object.entries(signError).filter(([_, value]) => value)
      );

      const currentError =
        errorMessage && Object.keys(errorMessage).length > 0
          ? errorMessage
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
  }, [errorMessage, signatureError, dutiesError]);

  const role = JSON.parse(localStorage.getItem("authToken"))?.role;
  const raw = localStorage.getItem("authToken");
  const tokenaccess = JSON.parse(raw || "{}")?.access_token || raw;

  const decoded = tokenaccess ? jwtDecode(tokenaccess) : null;
  const [isDataFoundErr, setIsDataFoundErr] = useState("");
  const [noDataFound, setNoDataFound] = useState(false);
  const [downloadLoaderTest, setDownloadLoaderTest] = useState(false);

  // Convert search params to object
  const searchParams = Object.fromEntries(new URLSearchParams(location.search));

  const timesheetDataView = async (_, setDownloadLoader) => {
    // API TimeSheetMgmtDataView
    if (setDownloadLoader) {
      setDownloadLoader(true);
      setDownloadLoaderTest(true);
    }
    setIsDataFoundErr("");
    setNoDataFound(false);
    if (
      token &&
      (role.toLowerCase() == "agency" || role.toLowerCase() == "user")
    ) {
      dispatch(TimeSheetMgmtDataView({ id, searchParams }))
        .unwrap()
        .then(() => {
          setDownloadLoader(false);
          setDownloadLoaderTest(false);
        })
        .catch((error) => {
          setDownloadLoader(false);
          setDownloadLoaderTest(false);
          if (error == "Invalid or expired token") {
            navigate("/login");
            localStorage.removeItem("authToken");
          } else if (error == "No data found") {
            setNoDataFound(true);
          } else {
            setNoDataFound(true);
          }
        });
    } else if (token && role == "guest_timesheet_user") {
      await dispatch(
        GetSingleTimesheet({
          id,
          searchParams,
          headers: {
            "x-guest-access": true,
          },
        })
      )
        .unwrap()

        .catch((error) => {
          if (
            error?.message == "Invalid or expired guest token" ||
            error?.message == "Invalid or expired token"
          ) {
            navigate(`/guest-login/${id}`);
            localStorage.removeItem("authToken");
          } else {
            setIsDataFoundErr(error);
            setNoDataFound(true);
          }
        });
    }
  };

  useEffect(() => {
    timesheetDataView();
  }, [location]);

  useEffect(() => {
    if (role == "Agency" || role == "User")
      dispatch(DBCheckConfigure("timesheet.management"));
  }, [token]);

  useEffect(() => {
    setAllowReasonForNoSignature(
      data?.visitData?.AllowReasonForNoSignature ? true : false
    );
    setNoSignatureReason(
      data?.visitData?.NoSignatureReasonText
        ? data?.visitData?.NoSignatureReasonText
        : ""
    );
    //ReviewNotes:- P1 Test this State Why Use setTimesheetData here
    setTimesheetData(
      role == "guest_timesheet_user" &&
        ((data?.visitData?.IVRCallInRequested == 1 &&
          data?.visitData?.VisitStartTime) ||
          (data?.visitData?.IVRCallOutRequested == 1 &&
            data?.visitData?.VisitStartTime))
        ? { ...data, reasons: [] }
        : data
    );
  }, [data]);

  const hoursTime = [
    ...[...Array(12)].map((_, i) => (i + 1).toString().padStart(2, "0")),
  ];
  const minTime = [...Array(60)].map((_, i) => i.toString().padStart(2, "0"));

  const startHour = watch("startHour");
  const startMinute = watch("startMinute");
  const startPeriod = watch("startPeriod");
  const endHour = watch("endHour");
  const endMinute = watch("endMinute");
  const endPeriod = watch("endPeriod");

  // ✅ ClockInDate ko "MM/DD/YYYY" format me set karna
  useEffect(() => {
    if (timesheetData?.visitData?.ClockInDate) {
      const clockInDate = DateFromISOString(
        timesheetData.visitData.ClockInDate
      );
      setStartDate(clockInDate);
    } else if (timesheetData?.visitData?.VisitStartTime) {
      const clockInDate = DateFromISOString(
        timesheetData?.visitData?.VisitStartTime
      );
      setStartDate(clockInDate);
    } else {
      const clockInDate = DateFromISOString(
        timesheetData?.visitData?.ScheduledStartTime
      );
      setStartDate(clockInDate);
    }
  }, [timesheetData?.visitData]);
  // ✅ Form reset aur default values set karna
  useEffect(() => {
    const visitStartTime =
      timesheetData?.visitData?.VisitStartTime &&
      TimeFromISOString(timesheetData?.visitData?.VisitStartTime);
    const visitEndTime =
      timesheetData?.visitData?.VisitEndTime &&
      TimeFromISOString(timesheetData?.visitData?.VisitEndTime);
    function extractTimeParts(timeInput) {
      if (!timeInput) {
        return {
          hour: "",
          minute: "",
          period: "",
        };
      }
      const [time, period] = timeInput.split(" ");
      const [hour, minute] = time.split(":");

      return {
        hour,
        minute,
        period,
      };
    }

    const {
      hour: VisitstartHour,
      minute: VisitstartMinute,
      period: VisitstartPeriod,
    } = extractTimeParts(visitStartTime);
    const {
      hour: VisitendHour,
      minute: VisitendMinute,
      period: VisitendPeriod,
    } = extractTimeParts(visitEndTime);
    if (
      timesheetData?.visitData?.ClockInTime &&
      timesheetData?.visitData?.ClockOutTime
    ) {
      const startTime = TimeFromISOString(
        timesheetData?.visitData?.ClockInTime
      );
      const endTime = TimeFromISOString(timesheetData?.visitData?.ClockOutTime);
      function extractTimeParts(timeInput) {
        const [time, period] = timeInput.split(" ");
        const [hour, minute] = time.split(":");
        return {
          hour,
          minute,
          period,
        };
      }

      const {
        hour: startHour,
        minute: startMinute,
        period: startPeriod,
      } = extractTimeParts(startTime);
      const {
        hour: endHour,
        minute: endMinute,
        period: endPeriod,
      } = extractTimeParts(endTime);
      // Setting Dropdown Selected Value
      // If you don't have clockInTime and clockOutTime then we prefer VisitStartTime and VisitEndTime in Dropdown Selected value
      reset({
        startHour: visitStartTime && !startTime ? VisitstartHour : startHour,
        startMinute:
          visitStartTime && !startTime ? VisitstartMinute : startMinute,
        startPeriod:
          visitStartTime && !startTime ? VisitstartPeriod : startPeriod,
        endHour: visitEndTime && !endTime ? VisitendHour : endHour,
        endMinute: visitEndTime && !endTime ? VisitendMinute : endMinute,
        endPeriod: visitEndTime && !endTime ? VisitendPeriod : endPeriod,
      });
    } else {
      const startTime = TimeFromISOString(
        timesheetData?.visitData?.ScheduledStartTime
      );
      const endTime = TimeFromISOString(
        timesheetData?.visitData?.ScheduledEndTime
      );
      function extractTimeParts(timeInput) {
        const [time, period] = timeInput.split(" ");
        const [hour, minute] = time.split(":");

        return {
          hour,
          minute,
          period,
        };
      }

      const {
        hour: startHour,
        minute: startMinute,
        period: startPeriod,
      } = extractTimeParts(startTime);
      const {
        hour: endHour,
        minute: endMinute,
        period: endPeriod,
      } = extractTimeParts(endTime);

      // if you don't have clockInTime and clockOutTime then we prefer VisitStartTime and VisitEndTime in Dropdown Selected value

      reset({
        startHour: visitStartTime ? VisitstartHour : startHour,
        startMinute: visitStartTime ? VisitstartMinute : startMinute,
        startPeriod: visitStartTime ? VisitstartPeriod : startPeriod,
        endHour: visitEndTime ? VisitendHour : endHour,
        endMinute: visitEndTime ? VisitendMinute : endMinute,
        endPeriod: visitEndTime ? VisitendPeriod : endPeriod,
      });
    }
  }, [timesheetData?.visitData, reset]);

  // ✅ End Date Calculation using moment.js
  useEffect(() => {
    if (timesheetData?.visitData?.ClockOutDate) {
      const VisitEndDate = DateFromISOString(
        timesheetData.visitData.ClockOutDate
      );
      setEndDate(VisitEndDate);
    } else if (timesheetData?.visitData?.VisitEndTime) {
      // Agar API se VisitEndTime aaya hai
      const VisitEndDate = DateFromISOString(
        timesheetData.visitData.VisitEndTime
      );
      setEndDate(VisitEndDate);
    } else {
      let updatedEndDate = startDate;

      // Create moment objects for start & end times
      const startTime = moment(
        `${startHour}:${startMinute} ${startPeriod}`,
        "hh:mm A"
      );
      const endTime = moment(`${endHour}:${endMinute} ${endPeriod}`, "hh:mm A");

      // Agar start = end, add 1 day
      if (
        startHour === endHour &&
        startMinute === endMinute &&
        startPeriod === endPeriod
      ) {
        updatedEndDate = moment(startDate, "MM/DD/YYYY")
          .add(1, "days")
          .format("MM/DD/YYYY");
      }

      // Agar endTime < startTime (overnight shift)
      else if (
        endTime.isBefore(startTime) ||
        (startPeriod === "PM" && endPeriod === "AM")
      ) {
        updatedEndDate = moment(startDate, "MM/DD/YYYY")
          .add(1, "days")
          .format("MM/DD/YYYY");
      }

      setEndDate(updatedEndDate);
    }
  }, [
    startPeriod,
    endPeriod,
    startHour,
    startMinute,
    endHour,
    endMinute,
    startDate,
    timesheetData,
  ]);

  // Function to calculate total hours dynamically
  const calculateTotalHours = () => {
    if (!startHour || !startMinute || !endHour || !endMinute) return "0:00";

    let startTime = moment(
      `${startHour}:${startMinute} ${startPeriod}`,
      "hh:mm A"
    );
    let endTime = moment(`${endHour}:${endMinute} ${endPeriod}`, "hh:mm A");

    if (
      startHour === endHour &&
      startMinute === endMinute &&
      startPeriod === endPeriod
    ) {
      return "24:00";
    }

    if (endTime.isBefore(startTime)) {
      endTime.add(1, "day");
    }

    let duration = moment.duration(endTime.diff(startTime));
    let totalMinutes = duration.asMinutes();

    let hours = Math.floor(totalMinutes / 60);
    let minutes = totalMinutes % 60;

    return isNaN(hours) || isNaN(minutes)
      ? "0:00"
      : `${hours}:${minutes.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    if (timesheetData?.duties) {
      const defaultSelection = {};
      timesheetData.duties.filter((item) => {
        defaultSelection[item.POCTaskCode] = item.selected;
      });
      setSelectedCheck(defaultSelection);
    }
  }, [timesheetData]);

  // ✅ Checkbox change function
  const handleCheckboxChange = (dutyId, checkboxType) => {
    setSelectedCheck((prev) => {
      // Agar same option dubara click ho raha hai to uncheck karna
      if (prev[dutyId] === checkboxType) {
        return { ...prev, [dutyId]: "" }; // ✅ Uncheck karega
      }
      return { ...prev, [dutyId]: checkboxType }; // ✅ Select karega
    });
  };

  const handleReasonChange = (e) => {
    setSelectedReason(e.target.value);
  };

  useEffect(() => {
    setSelectedReason(data?.visitData?.ReasonNotClockingInOut);
  }, [data]);
  let dutyCheck = Object.values(selectedCheck).filter(
    (value) => value !== undefined && value != ""
  );
  const personalTask = timesheetData?.duties
    ?.filter(
      (item) =>
        item?.Category?.toLowerCase() == "personal care" &&
        selectedCheck?.[item.POCTaskCode] !== undefined &&
        selectedCheck?.[item.POCTaskCode] != ""
    )
    ?.map((item) => ({
      ...item,
      status: selectedCheck[item.POCTaskCode],
    }));

  // 2️⃣ POC (non-personal) Tasks Array
  const pocTask = timesheetData?.duties
    ?.filter(
      (item) =>
        selectedCheck?.[item.POCTaskCode] !== undefined &&
        selectedCheck?.[item.POCTaskCode] !== ""
    )
    ?.map((item) => ({
      ...item,
      status: selectedCheck[item.POCTaskCode],
    }));
  const [caregiverSignature, setCaregiverSignature] = useState("");
  const [patientSignature, setPatientSignature] = useState("");

  const MinimumPOCTask = Number(data?.orgAgenciesMinimumPOCTask);
  const MinimumPersonalTask = Number(data?.orgAgenciesMinimumPersonalTask);
  const getOrgAgenciesTaskIds = _.chain(data?.orgAgenciesTaskIds)
    .split(",") // convert string to array
    .map(_.trim) // remove leading and trailing spaces
    .filter(Boolean) // remove empty strings
    .value(); // return array

  const checkCompleteDuties = dutyCheck?.filter((item) => item == "Complete");
  const personalTaskCompleteDuties = personalTask?.filter(
    (item) => item?.status == "Complete"
  );

  function getSignatureErrors({
    data,
    checkCompleteDuties,
    MinimumPOCTask,
    personalTaskCompleteDuties,
    MinimumPersonalTask,
    selectedReason,
  }) {
    const errors = [];

    // 🔴 First check Pending Request
    if (
      timesheetData?.visitData?.IVRCallInRequested == 1 ||
      timesheetData?.visitData?.IVRCallOutRequested == 1
    ) {
      return `<ul  style="list-style-type:disc;padding-left: 20px">
      <li><strong>Pending Request:</strong> You cannot submit the timesheet until the edit request is approved by admin.</li>
    </ul>`;
    }

    // ✅ Other validations (run only if Pending Request is not true)
    if (data?.duties?.length > 0 && checkCompleteDuties < MinimumPOCTask) {
      errors.push(
        `Minimum ${MinimumPOCTask} Complete duties must be selected.`
      );
    }
    if (
      data?.duties?.length > 0 &&
      personalTaskCompleteDuties < MinimumPersonalTask
    ) {
      errors.push(
        `Minimum ${MinimumPersonalTask} Complete Personal Task duties must be selected.`
      );
    }
    // ✅ 3️⃣ Missing Required Task IDs
    if (
      Array.isArray(getOrgAgenciesTaskIds) &&
      getOrgAgenciesTaskIds.length > 0
    ) {
      // extract all selected POCTaskCodes where duty is complete
      const completedCodes = pocTask
        ?.filter(
          (d) => d?.status == "Complete" || d?.status == "Client Refused"
        )
        ?.map((d) => String(d?.POCTaskCode));

      // find required IDs that are missing
      const missingTaskIds = _.difference(
        getOrgAgenciesTaskIds,
        completedCodes
      );

      if (missingTaskIds.length > 0) {
        errors.push(
          `The following required Task IDs must be marked as Complete: ${missingTaskIds.join(
            ", "
          )}`
        );
      }
    }
    if (!selectedReason) {
      errors.push("Reason must be selected.");
    }
    if (
      !Array.isArray(timesheetData?.duties) ||
      timesheetData?.duties.length === 0
    ) {
      errors.push(
        "Please reach out to your coordinator, as there are no POCs assigned to this patient."
      );
    }

    if (errors.length > 0) {
      return `<ul  style="list-style-type:disc;padding-left: 20px">${errors
        .map((msg) => `<li>${msg}</li>`)
        .join("")}</ul>`;
    }
    return null;
  }

  const errorSignatureMessage = getSignatureErrors({
    data,
    checkCompleteDuties: checkCompleteDuties?.length,
    MinimumPOCTask,
    personalTaskCompleteDuties: personalTaskCompleteDuties?.length,
    MinimumPersonalTask,
    selectedReason,
  });
  const onSubmit = (formData) => {
    // if (
    //   !Array.isArray(timesheetData?.duties) ||
    //   timesheetData?.duties.length === 0
    // ) {
    //   setDutiesError(
    //     "Please reach out to your coordinator, as there are no POCs assigned to this patient."
    //   );
    //   return; // Block submit
    // }
    if (errorSignatureMessage) {
      setSignatureError(errorSignatureMessage);
    } else {
      if (
        data?.duties?.length > 0 &&
        checkCompleteDuties?.length < MinimumPOCTask
      ) {
        setDutiesError(
          `Minimum ${MinimumPOCTask} Complete duties must be selected.`
        );
      } else if (
        data?.duties?.length > 0 &&
        personalTaskCompleteDuties?.length < MinimumPersonalTask
      ) {
        setDutiesError(
          `Minimum ${MinimumPersonalTask} Complete Personal Task duties must be selected.`
        );
      } else {
        setSignatureError("");
        setDutiesError("");

        const duties = Object.entries(selectedCheck)
          .filter(([id, status]) => status)
          .map(([id, status]) => ({
            [id]: status,
          }));

        // ReviewNotes:-P0- Convert timesheet date and time to UTC
        const getUTCDateTime = (date, hour, minute, period) => {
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

        const updatedData = {
          VisitDate: DateFromISOString(timesheetData?.visitData?.VisitDate), // Visit Date in UTC
          ClockInTime: getUTCDateTime(
            startDate,
            formData.startHour,
            formData.startMinute,
            formData.startPeriod
          ),
          ClockOutTime: getUTCDateTime(
            endDate,
            formData.endHour,
            formData.endMinute,
            formData.endPeriod
          ),
          CaregiverSignature:
            data?.visitData?.CaregiverSignatureBase64 || caregiverSignature,
          PatientSignature: allowReasonForNoSignature
            ? ""
            : data?.visitData?.PatientSignatureBase64 || patientSignature,
          Duties: duties,
          ReasonNotClockingInOut: selectedReason, // Adjust based on actual value
          CoordinatorID: data?.visitData?.CoordinatorID,
          CaregiverID: data?.visitData?.CaregiverID,
          TotalHours: calculateTotalHours(),
          AllowReasonForNoSignature: allowReasonForNoSignature,
          NoSignatureReasonText: allowReasonForNoSignature
            ? noSignatureReason
            : "",
          NoSignatureReason: data?.customizationField?.NoSignatureReason,
          PageNum: searchParams.pageNum,
        };
        dispatch(
          TimeSheetMgmtViewStore({
            formData: updatedData,
            id: id,
            buttonKey: `view-store-${id}`,
            headers:
              role == "guest_timesheet_user" ? { "x-guest-access": true } : {},
          })
        )
          .unwrap()
          .then((res) => {
            setShowSuccess(res.message);
            setSelectedReason("");
            if (!res.nextVisitId && !res.nextRowNumber) {
              timesheetDataView();
            }
            if (res.nextVisitId) {
              navigate(`/t/${res.nextVisitId}?PageNum=${res.nextRowNumber}`);
            }
          });
      }
    }
  };

  useEffect(() => {
    const initializeGoogleTranslate = () => {
      if (window.google && window.google.translate) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "",
            layout:
              window.google.translate.TranslateElement.InlineLayout.HORIZONTAL,
          },
          "google_translate_element"
        );
      }
    };

    const loadGoogleTranslateScript = () => {
      if (!document.querySelector("#google-translate-script")) {
        const script = document.createElement("script");
        script.id = "google-translate-script";
        script.src =
          "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      } else {
        // Re-initialize manually when navigating
        setTimeout(() => {
          initializeGoogleTranslate();
        }, 1000);
      }
    };

    // Global init callback
    window.googleTranslateElementInit = () => {
      initializeGoogleTranslate();
    };

    loadGoogleTranslateScript();

    return () => {
      window.googleTranslateElementInit = null;
    };
  }, []);

  useEffect(() => {
    if (errorSignatureMessage) {
      setIsDisabled(true);
    } else {
      setIsDisabled(false);
    }
  }, [selectedReason, dutyCheck]);

  const handleCloseSignatureErrorModal = () => setSignatureError("");
  const InfoAlert = ({ message }) => {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-700 shadow-sm">
        {/* Icon */}
        <svg
          className="h-5 w-5 flex-shrink-0 text-blue-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z"
          />
        </svg>

        {/* Message */}
        <p className="text-xs">{message}</p>
      </div>
    );
  };

  const [sendData, setSendData] = useState("");

  const getSendData = async (data) => {
    setSendData(data);
  };

  const fetchMessages = async (number, page) => {
    if (number) {
      const data = {
        caregiverNumber: number,
        Page: page ? page : 1,
      };
      // Dispatch the fetch chat action to retrieve messages
      await dispatch(TimeSheetMgmtChatView(data)).unwrap();
    }
  };

  const [copiedCode, setCopiedCode] = useState(null); // Track copied item

  const handleCopy = () => {
    const url = `${window.location.origin}/t/${id}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        setCopiedCode(id);
        setTimeout(() => setCopiedCode(null), 2000); // Reset after 2 seconds
      });
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopiedCode(id);
      setTimeout(() => setCopiedCode(null), 2000);
    }
  };

  const MarkasCompleteTimesheetMgmt = async (id) => {
    await dispatch(
      TimeSheetMgmtMarkAsComplete({
        id: id,
        buttonKey: `mark-as-complete-timesheet-${id}`,
      })
    )
      .unwrap()
      .then(() => {
        timesheetDataView();
        setSelectedReason("");
        document
          .getElementById("mark-as-complete-timesheet-modal-close")
          .click();
      });
  };

  const clearTimesheetMgmt = async (id) => {
    await dispatch(
      TimeSheetMgmtClear({
        id: id,
        buttonKey: `clear-timesheet-${id}`,
      })
    )
      .unwrap()
      .then(() => {
        timesheetDataView();
        setSelectedReason("");
        document.getElementById("clear-timesheet-modal-close").click();
      });
  };

  const getNotes = async (id) => {
    if (!id) return;
    await dispatch(GetNoteTemplates()).unwrap();
    await dispatch(TimesheetGetNotes(id));
  };
  const getChatsTemplates = async () => {
    await dispatch(GetChatTemplates()).unwrap();
  };
  const getRejectTimesheetTemplates = async () => {
    await dispatch(GetRejectTimesheetTemplates()).unwrap();
  };

  const logDataFunc = async (id) => {
    await dispatch(GetAuditLogData(id)).unwrap();
  };

  return (
    <>
      <UseTitle formattedTitle="View | Timesheet Management" />
      {noDataFound ? (
        <div className="h-screen w-full flex flex-col justify-center items-center bg-white text-center">
          <FaExclamationCircle className="text-gray-400 mb-4" size={60} />
          <h1 className="text-2xl font-semibold text-gray-700">
            No data found
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Try again later or check back soon.
          </p>
        </div>
      ) : (
        <>
          <EditRequestModel
            sendIVRClockIn={sendIVRClockIn}
            sendIVRClockOut={sendIVRClockOut}
            onLoadAPI={timesheetDataView}
            setIVRCallInRequestedReason={setIVRCallInRequestedReason}
            setIVRCallOutRequestedReason={setIVRCallOutRequestedReason}
            IVRCallInRequestedReason={IVRCallInRequestedReason}
            IVRCallOutRequestedReason={IVRCallOutRequestedReason}
          />
          <NeedHelpModal
            videoUrl={timesheetData?.customizationField?.SupportVideoLink}
          />
          <div id="google_translate_element"></div>
          {isDataFoundErr?.errorType == "UnauthorizedException" ? (
            <div className="auth-page-wrapper text-center h-[100vh] flex items-center justify-center  pt-5">
              <div>
                <h3
                  className={`${
                    isTab
                      ? "text-[40px]"
                      : isMobile
                      ? "text-[30px]"
                      : " text-[70px]"
                  }`}
                >
                  Access Denied
                </h3>
              </div>
            </div>
          ) : loading && !downloadLoaderTest ? (
            <Loader />
          ) : dataView?.isAlreadySubmitted ? (
            <div className="text-center px-4 my-5">
              <h1 className="md:text-[120px] text-[100px]  text-red-500">
                Thank You{" "}
              </h1>
              <p className="text-[20px] font-normal text-black-800">
                {showSuccess ? showSuccess : dataView?.message}
              </p>
              <button
                type="button"
                onClick={() => {
                  navigate(`/single-visit`);
                  localStorage.setItem("timesheetId", id);
                }}
                className="btn btn-primary btn-primary-new   mt-2 "
              >
                <i className="ri-eye-line label-icon align-middle"></i> More
                Visits
              </button>
            </div>
          ) : (
            <div className="w-[90%] mx-auto">
              <div className="container-fluid bg-white">
                <div className="mt-20">
                  <div className="container-fluid">
                    <div
                      className={`grid grid-cols-2 relative items-center gap-3 flex-wrap   ${
                        role != "guest_timesheet_user"
                          ? "justify-content-end !pt-3"
                          : "sm:!p-0 "
                      }`}
                    >
                      {role == "guest_timesheet_user" ? (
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
                          <button
                            onClick={() => {
                              navigate(`/single-visit`);
                              localStorage.setItem("timesheetId", id);
                            }}
                            className="bg-primary-new p-2 pt0 text-3xl z-10  sm:static text-white text-center w-[60px] rounded-b-full top-[0px] left-[5px] max-sm:right-[10px]"
                          >
                            <span className="text-xs block">More Visits</span>
                            <i className="ri-eye-line label-icon align-middle mt-1"></i>
                          </button>
                        </div>
                      ) : (
                        <div className="col-span-1 sm-btn  action-buttons">
                          {data?.visitData?.NotificationTextNumber && (
                            <button
                              type="button"
                              data-tooltip="Chat Timesheet"
                              onClick={() => {
                                getSendData(data?.visitData),
                                  fetchMessages(
                                    data?.visitData?.NotificationTextNumber
                                  );
                                getChatsTemplates();
                              }}
                              className="btn btn-warning btn-warning-new btn-sm me-1"
                              data-bs-toggle="modal"
                              data-bs-target="#createFolderModal"
                            >
                              <i className="ri-chat-3-fill label-icon align-middle" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleCopy(window.location?.href)}
                            className="btn btn-info btn-info-new btn-sm me-1"
                            data-tooltip="Copy Timesheet"
                            disabled={copiedCode === id}
                          >
                            {copiedCode === id ? (
                              <i className="ri-check-line label-icon align-middle" />
                            ) : (
                              <i className="ri-file-copy-line label-icon align-middle" />
                            )}
                          </button>

                          <button
                            type="button"
                            className="btn btn-primary btn-primary-new btn-sm me-1"
                            data-tooltip="Send Timesheet"
                            data-bs-target={
                              data?.visitData?.TRFlag == 0 ||
                              !data?.visitData?.TRFlag
                                ? "#send-phone-timesheet-modal"
                                : ""
                            }
                            data-bs-toggle="modal"
                            onClick={() => getSendData(data?.visitData)}
                            disabled={
                              data?.visitData?.TRFlag == 0 ||
                              !data?.visitData?.TRFlag
                                ? false
                                : true
                            }
                          >
                            <i className="ri-send-plane-fill label-icon align-middle" />
                          </button>
                          <button
                            type="button"
                            className="btn btn8 btn-dark btn-sm me-1"
                            data-toggle="tooltip"
                            data-tooltip="Mail Timesheet"
                            data-bs-target={
                              data?.visitData?.TRFlag == 0 ||
                              !data?.visitData?.TRFlag
                                ? "#send-mail-timesheet-modal"
                                : ""
                            }
                            data-bs-toggle="modal"
                            onClick={() => getSendData(data?.visitData)}
                            disabled={
                              data?.visitData?.TRFlag == 0 ||
                              !data?.visitData?.TRFlag
                                ? false
                                : true
                            }
                          >
                            <i className="ri-mail-line label-icon align-middle" />
                          </button>

                          {data?.visitData?.TRFlag == 1 && (
                            <>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new btn-sm me-1"
                                data-tooltip="HHA Push"
                                onClick={() => getSendData(data?.visitData)}
                                data-bs-target="#hha-push-modal"
                                data-bs-toggle="modal"
                                disabled={
                                  timesheetData?.visitData?.IsPushHHAFlag == 1
                                    ? true
                                    : false
                                }
                              >
                                <i className="ri-share-forward-fill label-icon align-middle" />
                              </button>
                              <PrintPage
                                id={id}
                                data={data?.visitData}
                                timesheetDataView={timesheetDataView}
                                dataView={data}
                              />
                              <button
                                type="button"
                                className="btn btn8 btn-dark btn-sm me-1"
                                data-toggle="tooltip"
                                data-tooltip="Mail Timesheet"
                                data-bs-target={"#send-mail-pdf-modal"}
                                data-bs-toggle="modal"
                                onClick={() => {
                                  getSendData(data?.visitData),
                                    timesheetDataView(id);
                                }}
                              >
                                <FaEnvelopeOpenText className="inline-block text-[11px] leading-[12px]" />
                              </button>
                              <button
                                type="button"
                                className="btn btn9 btn-sm me-1"
                                data-tooltip="Clear Timesheet"
                                data-bs-target="#clear-modal"
                                data-bs-toggle="modal"
                                onClick={() => getSendData(data?.visitData)}
                              >
                                <i className="ri-eraser-fill label-icon text-white align-middle" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-danger-new  btn-sm me-1"
                                data-tooltip="Reject Timesheet"
                                onClick={() => {
                                  getSendData(data?.visitData);
                                  getRejectTimesheetTemplates();
                                }}
                                data-bs-toggle="modal"
                                data-bs-target="#reject-timesheet-modal"
                              >
                                <i className="ri-close-circle-line label-icon text-white align-middle" />
                              </button>

                              {decoded?.TimesheetMarkAsCompleted == 1 && (
                                <button
                                  type="button"
                                  disabled={
                                    timesheetData?.visitData?.IsPushHHAFlag == 1
                                      ? true
                                      : false
                                  }
                                  className="btn btn-success btn-success-new btn-sm me-1"
                                  data-tooltip="Mark as Completed"
                                  onClick={() => getSendData(data?.visitData)}
                                  data-bs-toggle="modal"
                                  data-bs-target="#mark-completed-modal"
                                >
                                  <i className="ri-check-double-line label-icon text-white align-middle" />
                                </button>
                              )}
                            </>
                          )}
                          <button
                            type="button"
                            className="btn btn-warning  btn-sm me-1"
                            data-tooltip="Notes"
                            onClick={() => {
                              getSendData(data?.visitData), getNotes(id);
                            }}
                            data-bs-toggle="modal"
                            data-bs-target="#add-timesheet-note-modal"
                          >
                            <i className="ri-booklet-line label-icon text-white align-middle" />
                          </button>
                          <button
                            type="button"
                            className="btn btn-warning btn-warning-new btn-sm me-1"
                            data-tooltip="Log"
                            onClick={() => {
                              getSendData(data?.visitData),
                                logDataFunc(data?.visitData?.VisitID);
                            }}
                            data-bs-toggle="modal"
                            data-bs-target="#log-modal"
                          >
                            <i className="ri-login-box-line label-icon text-white align-middle" />
                          </button>
                        </div>
                      )}
                      <div
                        className={`${
                          role != "guest_timesheet_user"
                            ? "col-span-1"
                            : "sm:col-span-1 col-span-2 "
                        } flex items-center justify-center sm:justify-end`}
                      >
                        <div className="flex items-center gap-2 me-2">
                          {" "}
                          <button
                            className={`btn btn-primary btn-sm ${
                              data?.prevVisitId ? "" : "cursor-not-allowed"
                            } `}
                            data-tooltip="Previous"
                            onClick={() => {
                              const searchParams = new URLSearchParams(
                                location.search
                              );
                              searchParams.set("PageNum", data?.prevRowNumber);
                              navigate(
                                `/t/${
                                  data?.prevVisitId
                                }?${searchParams.toString()}`
                              );
                            }}
                            disabled={!data?.prevVisitId}
                          >
                            <i className="ri-arrow-left-line"></i>
                          </button>
                          <button
                            className={`btn btn-primary ${
                              data?.nextVisitId ? "" : "cursor-not-allowed"
                            }  btn-sm`}
                            data-tooltip="Next"
                            onClick={() => {
                              const searchParams = new URLSearchParams(
                                location.search
                              );
                              searchParams.set("PageNum", data?.nextRowNumber);
                              navigate(
                                `/t/${
                                  data?.nextVisitId
                                }?${searchParams.toString()}`
                              );
                            }}
                            disabled={!data?.nextVisitId}
                          >
                            <i className="ri-arrow-right-line"></i>
                          </button>
                        </div>

                        <div
                          className={`language-select max-w-[100%] w-[200px] ${
                            role != "guest_timesheet_user" && ""
                          } `}
                        >
                          <select
                            name="language"
                            className="notranslate form-select border p-2 rounded"
                            onChange={(e) => {
                              const googleSelect =
                                document.querySelector(".goog-te-combo");
                              if (googleSelect) {
                                googleSelect.value = e.target.value;
                                googleSelect.dispatchEvent(new Event("change"));
                              }
                            }}
                          >
                            <option value="en">Select Language</option>
                            <option value="zh-CN">Chinese</option>
                            <option value="en">English</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                            <option value="ru">Russian</option>
                            <option value="es">Spanish</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-xl-12 justify-center flex">
                      <div className="text-center mt-2 mb-4">
                        <span className="logo-lg ">
                          {data?.OrgLogo && (
                            <img
                              src={data?.OrgLogo}
                              className="h-[80px] w-[200px] object-contain"
                              alt="true"
                            />
                          )}
                        </span>
                      </div>
                    </div>
                  </div>
                  <form action="" onSubmit={handleSubmit(onSubmit)}>
                    <div className="row">
                      <div className="col-xl-12">
                        <div className="card mb-2 h-inherit">
                          <div className="table-responsive">
                            <table className="table table-striped align-middle mb-0 certified-table table-bordered">
                              <thead className="table-light sticky top-[-1px]">
                                <tr>
                                  <th className="text-center">Client Name</th>
                                  <th className="text-center">
                                    Caregiver Name
                                  </th>
                                  <th className="text-center">
                                    Client Address
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="">
                                <tr>
                                  <td className="align-middle text-center">
                                    {isTab ? (
                                      <div>
                                        <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                          Client Name
                                        </h5>
                                        <span>
                                          {" "}
                                          {timesheetData?.visitData?.PatientName
                                            ? UCWords(
                                                timesheetData?.visitData
                                                  ?.PatientName
                                              )
                                            : "N/A"}
                                        </span>
                                      </div>
                                    ) : timesheetData?.visitData
                                        ?.PatientName ? (
                                      UCWords(
                                        timesheetData?.visitData?.PatientName
                                      )
                                    ) : (
                                      "N/A"
                                    )}
                                  </td>
                                  <td className="align-middle text-center">
                                    {isTab ? (
                                      <div>
                                        <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                          Caregiver Name
                                        </h5>
                                        <span>
                                          {" "}
                                          {timesheetData?.visitData
                                            ?.CaregiverName
                                            ? UCWords(
                                                timesheetData?.visitData
                                                  ?.CaregiverName
                                              )
                                            : "N/A"}
                                        </span>
                                      </div>
                                    ) : timesheetData?.visitData
                                        ?.CaregiverName ? (
                                      UCWords(
                                        timesheetData?.visitData?.CaregiverName
                                      )
                                    ) : (
                                      "N/A"
                                    )}
                                  </td>
                                  <td className="align-middle text-center">
                                    {isTab ? (
                                      <div>
                                        <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                          Client Address
                                        </h5>
                                        <span>
                                          {timesheetData?.visitData
                                            ?.PatientAddress
                                            ? `${timesheetData?.visitData?.PatientAddress}`
                                            : "N/A"}
                                        </span>
                                      </div>
                                    ) : timesheetData?.visitData
                                        ?.PatientAddress ? (
                                      `${timesheetData?.visitData?.PatientAddress}`
                                    ) : (
                                      "N/A"
                                    )}
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                        {token && (
                          <div className="card mb-2 h-inherit">
                            <div className="table-responsive">
                              <table className="table table-striped align-middle mb-0 certified-table table-bordered">
                                <thead className="table-light sticky top-[-1px]">
                                  <tr>
                                    {timesheetData?.customizationField
                                      ?.CaregiverSSN && (
                                      <th className="text-center">
                                        Caregiver SSN
                                      </th>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.PatientMedicaId && (
                                      <th className="text-center">
                                        Medicaid Number
                                      </th>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.Coordinator && (
                                      <th className="text-center">
                                        {" "}
                                        Coordinator’s Name
                                      </th>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.ContractsName && (
                                      <th className="text-center">
                                        {" "}
                                        Contract Name
                                      </th>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.CaregiverCode && (
                                      <th className="text-center">
                                        {" "}
                                        Caregiver Code
                                      </th>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.TimeAndAttendancePIN && (
                                      <th className="text-center">
                                        {" "}
                                        Attendance PIN
                                      </th>
                                    )}
                                  </tr>
                                </thead>
                                <tbody className="">
                                  <tr>
                                    {timesheetData?.customizationField
                                      ?.CaregiverSSN && (
                                      <td className="align-middle text-center">
                                        {isTab ? (
                                          <div>
                                            <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                              Caregiver SSN
                                            </h5>
                                            <span>
                                              {" "}
                                              {timesheetData?.visitData?.SSN
                                                ? timesheetData?.visitData?.SSN
                                                : "N/A"}
                                            </span>
                                          </div>
                                        ) : timesheetData?.visitData?.SSN ? (
                                          timesheetData?.visitData?.SSN
                                        ) : (
                                          "N/A"
                                        )}
                                      </td>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.PatientMedicaId && (
                                      <td className="align-middle text-center">
                                        {isTab ? (
                                          <div>
                                            <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                              Medicaid Number
                                            </h5>
                                            <span>
                                              {" "}
                                              {timesheetData?.visitData
                                                ?.MedicaidNumber
                                                ? timesheetData?.visitData
                                                    ?.MedicaidNumber
                                                : "N/A"}
                                            </span>
                                          </div>
                                        ) : timesheetData?.visitData
                                            ?.MedicaidNumber ? (
                                          timesheetData?.visitData
                                            ?.MedicaidNumber
                                        ) : (
                                          "N/A"
                                        )}
                                      </td>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.Coordinator && (
                                      <td className="align-middle text-center">
                                        {isTab ? (
                                          <div>
                                            <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                              Coordinator’s Name
                                            </h5>
                                            <span>
                                              {" "}
                                              {timesheetData?.visitData
                                                ?.Coordinators
                                                ? timesheetData?.visitData
                                                    ?.Coordinators
                                                : "N/A"}
                                            </span>
                                          </div>
                                        ) : timesheetData?.visitData
                                            ?.Coordinators ? (
                                          timesheetData?.visitData?.Coordinators
                                        ) : (
                                          "N/A"
                                        )}
                                      </td>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.ContractsName && (
                                      <td className="align-middle text-center">
                                        {isTab ? (
                                          <div>
                                            <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                              Contract Name
                                            </h5>
                                            <span>
                                              {" "}
                                              {timesheetData?.visitData
                                                ?.ContractName
                                                ? timesheetData?.visitData
                                                    ?.ContractName
                                                : "N/A"}
                                            </span>
                                          </div>
                                        ) : timesheetData?.visitData
                                            ?.ContractName ? (
                                          timesheetData?.visitData?.ContractName
                                        ) : (
                                          "N/A"
                                        )}
                                      </td>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.CaregiverCode && (
                                      <td className="align-middle text-center">
                                        {isTab ? (
                                          <div>
                                            <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                              Caregiver Code
                                            </h5>
                                            <span>
                                              {" "}
                                              {timesheetData?.visitData
                                                ?.CaregiverCode
                                                ? timesheetData?.visitData
                                                    ?.CaregiverCode
                                                : "N/A"}
                                            </span>
                                          </div>
                                        ) : timesheetData?.visitData
                                            ?.CaregiverCode ? (
                                          timesheetData?.visitData
                                            ?.CaregiverCode
                                        ) : (
                                          "N/A"
                                        )}
                                      </td>
                                    )}
                                    {timesheetData?.customizationField
                                      ?.TimeAndAttendancePIN && (
                                      <td className="align-middle text-center">
                                        {isTab ? (
                                          <div>
                                            <h5 className="text-[13px] font-semibold  !py-[15px] border-bottom">
                                              Attendance PIN
                                            </h5>
                                            <span>
                                              {" "}
                                              {timesheetData?.visitData
                                                ?.TimeAndAttendancePIN
                                                ? timesheetData?.visitData
                                                    ?.TimeAndAttendancePIN
                                                : "N/A"}
                                            </span>
                                          </div>
                                        ) : timesheetData?.visitData
                                            ?.TimeAndAttendancePIN ? (
                                          timesheetData?.visitData
                                            ?.TimeAndAttendancePIN
                                        ) : (
                                          "N/A"
                                        )}
                                      </td>
                                    )}
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    {timesheetData?.customizationField
                      ?.GeneralInstructionTextArea &&
                      timesheetData?.customizationField?.GeneralInstruction && (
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
                                      timesheetData?.customizationField
                                        ?.GeneralInstructionTextArea,
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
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
                          <tr>
                            <td
                              width={200}
                              valign="middle"
                              className="text-center fs-12 fw-bold text-uppercase"
                            >
                              I certified that the hours represents the hours
                              worked daily.
                            </td>
                            <td
                              // width={100}
                              // colSpan={2}
                              valign="middle"
                              className="text-center"
                            >
                              <h5 className="md:hidden fs-12">Date (M/D/YY)</h5>
                              {DateFromISOString(
                                timesheetData?.visitData?.VisitDate
                              )}
                            </td>
                            <td
                              // width={100}
                              // colSpan={2}
                              valign="middle"
                              className="text-center"
                            >
                              <h5 className="md:hidden fs-12">
                                Scheduled Start Date/Time
                              </h5>
                              {DateFromISOString(
                                timesheetData?.visitData?.ScheduledStartTime
                              )}
                              <br />
                              {TimeFromISOString(
                                timesheetData?.visitData?.ScheduledStartTime
                              )}
                            </td>
                            <td
                              // width={100}
                              // colSpan={2}
                              valign="middle"
                              className="text-center"
                            >
                              <h5 className="md:hidden fs-12">
                                Scheduled End Date/Time
                              </h5>
                              {DateFromISOString(
                                timesheetData?.visitData?.ScheduledEndTime
                              )}{" "}
                              <br />
                              {TimeFromISOString(
                                timesheetData?.visitData?.ScheduledEndTime
                              )}
                            </td>

                            <td className="text-center" valign="middle">
                              <h5 className="md:hidden fs-12">
                                Start Time (AM/PM)
                              </h5>
                              <div className="flex flex-wrap justify-center mb-2 gap-1">
                                <Controller
                                  name="startHour"
                                  control={control}
                                  render={({ field }) => (
                                    <select
                                      className="form-select w-[80px] max-w-[80px]"
                                      {...field}
                                      disabled={
                                        (timesheetData?.visitData
                                          ?.IVRCallInRequested == null ||
                                          timesheetData?.visitData
                                            ?.IVRCallInRequested == 1 ||
                                          timesheetData?.visitData
                                            ?.IVRCallInRequested == 3) &&
                                        timesheetData?.visitData
                                          ?.VisitStartTime &&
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
                                  name="startMinute"
                                  control={control}
                                  render={({ field }) => (
                                    <select
                                      className="form-select w-[80px] max-w-[80px]"
                                      {...field}
                                      disabled={
                                        (timesheetData?.visitData
                                          ?.IVRCallInRequested == null ||
                                          timesheetData?.visitData
                                            ?.IVRCallInRequested == 1 ||
                                          timesheetData?.visitData
                                            ?.IVRCallInRequested == 3) &&
                                        timesheetData?.visitData
                                          ?.VisitStartTime &&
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
                                <Controller
                                  name="startPeriod"
                                  control={control}
                                  render={({ field }) => (
                                    <div className="flex  border border-red-600 rounded-md overflow-hidden">
                                      <button
                                        type="button"
                                        className={`btn text-center py-1 text-sm font-semibold ${
                                          field.value === "AM"
                                            ? "!bg-red-600 !text-white"
                                            : "bg-white text-black"
                                        }`}
                                        onClick={() => field.onChange("AM")}
                                        disabled={
                                          (timesheetData?.visitData
                                            ?.IVRCallInRequested == null ||
                                            timesheetData?.visitData
                                              ?.IVRCallInRequested == 1 ||
                                            timesheetData?.visitData
                                              ?.IVRCallInRequested == 3) &&
                                          timesheetData?.visitData
                                            ?.VisitStartTime &&
                                          true
                                        }
                                      >
                                        AM
                                      </button>
                                      <button
                                        type="button"
                                        className={`btn text-center py-1 text-sm font-semibold ${
                                          field.value === "PM"
                                            ? "!bg-red-600 !text-white"
                                            : "bg-white text-black"
                                        }`}
                                        onClick={() => field.onChange("PM")}
                                        disabled={
                                          (timesheetData?.visitData
                                            ?.IVRCallInRequested == null ||
                                            timesheetData?.visitData
                                              ?.IVRCallInRequested == 1 ||
                                            timesheetData?.visitData
                                              ?.IVRCallInRequested == 3) &&
                                          timesheetData?.visitData
                                            ?.VisitStartTime &&
                                          true
                                        }
                                      >
                                        PM
                                      </button>
                                    </div>
                                  )}
                                />
                              </div>

                              <p className="text-center mt-2"> {startDate}</p>

                              {timesheetData?.customizationField
                                ?.DisableEditRequestFlag &&
                                (timesheetData?.visitData?.IVRCallInRequested ==
                                  null &&
                                timesheetData?.visitData?.VisitStartTime ? (
                                  <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    data-bs-toggle="modal"
                                    data-bs-target="#send-request-modal"
                                    onClick={() => {
                                      setSendIVRClockIn(1),
                                        setIVRCallInRequestedReason(true);
                                    }}
                                  >
                                    Request Edit
                                  </button>
                                ) : timesheetData?.visitData
                                    ?.IVRCallInRequested == 1 &&
                                  timesheetData?.visitData?.VisitStartTime ? (
                                  <button
                                    type="button"
                                    className="btn btn-success btn-sm"
                                    disabled
                                  >
                                    Already Requested
                                  </button>
                                ) : timesheetData?.visitData
                                    ?.IVRCallInRequested == 3 ? (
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
                                        open ? "mouse-over-popover" : undefined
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
                                        {
                                          timesheetData?.visitData
                                            ?.IVRCallInComment
                                        }
                                      </Typography>
                                    </Popover>
                                  </div>
                                ) : (
                                  ""
                                ))}
                            </td>
                            <td className="text-center" valign="middle">
                              <h5 className="md:hidden fs-12">
                                End Time (AM/PM)
                              </h5>
                              <div className="flex flex-wrap justify-center mb-2 gap-1">
                                <Controller
                                  name="endHour"
                                  control={control}
                                  render={({ field }) => (
                                    <select
                                      className="form-select  w-[80px] max-w-[80px]"
                                      {...field}
                                      disabled={
                                        (timesheetData?.visitData
                                          ?.IVRCallOutRequested == null ||
                                          timesheetData?.visitData
                                            ?.IVRCallOutRequested == 1 ||
                                          timesheetData?.visitData
                                            ?.IVRCallOutRequested == 3) &&
                                        timesheetData?.visitData
                                          ?.VisitEndTime &&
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
                                  name="endMinute"
                                  control={control}
                                  render={({ field }) => (
                                    <select
                                      className="form-select  w-[80px] max-w-[80px]"
                                      {...field}
                                      disabled={
                                        (timesheetData?.visitData
                                          ?.IVRCallOutRequested == null ||
                                          timesheetData?.visitData
                                            ?.IVRCallOutRequested == 1 ||
                                          timesheetData?.visitData
                                            ?.IVRCallOutRequested == 3) &&
                                        timesheetData?.visitData
                                          ?.VisitEndTime &&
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
                                <Controller
                                  name="endPeriod"
                                  control={control}
                                  render={({ field }) => (
                                    <div className="flex border  border-red-600 rounded-md overflow-hidden ">
                                      <button
                                        type="button"
                                        className={`btn text-center py-1 text-sm font-semibold ${
                                          field.value === "AM"
                                            ? "!bg-red-600 text-white"
                                            : "!bg-white text-black"
                                        }`}
                                        onClick={() => field.onChange("AM")}
                                        disabled={
                                          (timesheetData?.visitData
                                            ?.IVRCallOutRequested == null ||
                                            timesheetData?.visitData
                                              ?.IVRCallOutRequested == 1 ||
                                            timesheetData?.visitData
                                              ?.IVRCallOutRequested == 3) &&
                                          timesheetData?.visitData
                                            ?.VisitEndTime &&
                                          true
                                        }
                                      >
                                        AM
                                      </button>
                                      <button
                                        type="button"
                                        className={`btn text-center py-1 text-sm font-semibold ${
                                          field.value === "PM"
                                            ? "!bg-red-600 text-white"
                                            : "!bg-white text-black"
                                        }`}
                                        onClick={() => field.onChange("PM")}
                                        disabled={
                                          (timesheetData?.visitData
                                            ?.IVRCallOutRequested == null ||
                                            timesheetData?.visitData
                                              ?.IVRCallOutRequested == 1 ||
                                            timesheetData?.visitData
                                              ?.IVRCallOutRequested == 3) &&
                                          timesheetData?.visitData
                                            ?.VisitEndTime &&
                                          true
                                        }
                                      >
                                        PM
                                      </button>
                                    </div>
                                  )}
                                />
                              </div>
                              <p className="text-center mt-2">
                                {endDate && endDate}
                              </p>
                              {timesheetData?.customizationField
                                ?.DisableEditRequestFlag &&
                                (timesheetData?.visitData
                                  ?.IVRCallOutRequested == null &&
                                timesheetData?.visitData?.VisitEndTime ? (
                                  <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    data-bs-toggle="modal"
                                    data-bs-target="#send-request-modal"
                                    onClick={() => {
                                      setSendIVRClockOut(1),
                                        setIVRCallOutRequestedReason(true);
                                    }}
                                  >
                                    Request Edit
                                  </button>
                                ) : timesheetData?.visitData
                                    ?.IVRCallOutRequested == 1 &&
                                  timesheetData?.visitData?.VisitEndTime ? (
                                  <button
                                    type="button"
                                    className="btn btn-success btn-sm"
                                    disabled
                                  >
                                    Already Requested
                                  </button>
                                ) : timesheetData?.visitData
                                    ?.IVRCallOutRequested == 3 ? (
                                  <div className="flex items-center justify-center gap-1 mt-1 relative">
                                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">
                                      Rejected
                                    </span>

                                    <Typography
                                      aria-owns={
                                        open ? "mouse-over-popover" : undefined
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
                                        {
                                          timesheetData?.visitData
                                            ?.IVRCallOutComment
                                        }
                                      </Typography>
                                    </Popover>
                                  </div>
                                ) : (
                                  ""
                                ))}
                            </td>
                            <td className="text-center" valign="middle">
                              <h5 className="md:hidden fs-12">Total</h5>
                              <p>
                                {calculateTotalHours()
                                  ? calculateTotalHours()
                                  : "No"}
                              </p>{" "}
                              {/* ✅ Check if this renders */}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {!isTab ? (
                      <>
                        <h4 className="fs-20 fw-bold flex items-center">
                          <label htmlFor="" className="text-[#f06548] mr-1">
                            *
                          </label>{" "}
                          Duties
                        </h4>
                        <div className={`table-responsive pb-2 max-h-[300px] `}>
                          <table className="table table-striped align-middle mb-0 service-table table-bordered">
                            <thead className="table-light sticky top-[-1px] bg-[#f4e5e5]">
                              <tr className="bg-green">
                                <th width="6%" className="fs-16">
                                  {" "}
                                  Code{" "}
                                </th>
                                <th className="text-start fs-16">Name</th>
                                <th className="text-start fs-16">Category</th>
                                <th width="12%" className="text-center fs-16">
                                  Completed
                                </th>
                                <th width="12%" className="text-center fs-16">
                                  Client Refused
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {timesheetData?.duties?.length > 0 ? (
                                timesheetData?.duties?.map((item, i) => {
                                  return (
                                    <tr key={item.POCTaskCode}>
                                      <td>{item.POCTaskCode}</td>
                                      <td>{item.Duty}</td>
                                      <td>{item.Category}</td>
                                      <td className="text-center">
                                        <input
                                          type="checkbox"
                                          checked={
                                            selectedCheck[item.POCTaskCode] ===
                                            "Complete"
                                          }
                                          onChange={() =>
                                            handleCheckboxChange(
                                              item.POCTaskCode,
                                              "Complete"
                                            )
                                          }
                                          disabled={
                                            role == "guest_timesheet_user" &&
                                            ((timesheetData?.visitData
                                              ?.IVRCallOutRequested == 1 &&
                                              timesheetData?.visitData
                                                ?.VisitEndTime) ||
                                              (timesheetData?.visitData
                                                ?.IVRCallInRequested == 1 &&
                                                timesheetData?.visitData
                                                  ?.VisitStartTime))
                                          }
                                          className="form-check-input"
                                        />
                                      </td>
                                      <td className="text-center">
                                        <input
                                          type="checkbox"
                                          checked={
                                            selectedCheck[item.POCTaskCode] ===
                                            "Client Refused"
                                          }
                                          disabled={
                                            role == "guest_timesheet_user" &&
                                            ((timesheetData?.visitData
                                              ?.IVRCallOutRequested == 1 &&
                                              timesheetData?.visitData
                                                ?.VisitEndTime) ||
                                              (timesheetData?.visitData
                                                ?.IVRCallInRequested == 1 &&
                                                timesheetData?.visitData
                                                  ?.VisitStartTime))
                                          }
                                          onChange={() =>
                                            handleCheckboxChange(
                                              item.POCTaskCode,
                                              "Client Refused"
                                            )
                                          }
                                          className="form-check-input"
                                        />
                                      </td>
                                    </tr>
                                  );
                                })
                              ) : (
                                <tr className="">
                                  <td
                                    colSpan={5}
                                    className=" text-center border-0"
                                  >
                                    No Duties Found
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </>
                    ) : (
                      <>
                        <h4 className="fs-20 fw-bold">
                          <label htmlFor="" className="text-[#f06548] mr-1">
                            *
                          </label>
                          Duties
                        </h4>
                        <div
                          className={`grid grid-cols-1 md:grid-cols-2 mb-3 gap-4 ${
                            timesheetData?.duties?.length > 0
                              ? " h-[400px]"
                              : ""
                          } overflow-y-scroll`}
                        >
                          {timesheetData?.duties?.length === 0 ? (
                            <>
                              <div className="bg-white  p-2  border border-gray-200 flex flex-col gap-2 relative">
                                <div className="flex justify-center items-center">
                                  <span className="font-semibold ">
                                    No Duties Found
                                  </span>
                                </div>
                              </div>
                            </>
                          ) : (
                            timesheetData?.duties?.map((item, i) => (
                              <div
                                key={i}
                                className="bg-white rounded-xl p-4 shadow-md border border-gray-200 flex flex-col gap-2 relative"
                              >
                                <div className="flex justify-between border-b pb-1">
                                  <span className="font-semibold">Code</span>
                                  <span>{item.POCTaskCode}</span>
                                </div>

                                <div className="flex justify-between border-b pb-1">
                                  <span className="font-semibold">Name</span>
                                  <span className="text-end">{item.Duty}</span>
                                </div>
                                <div className="flex justify-between border-b pb-1">
                                  <span className="font-semibold">
                                    Category
                                  </span>
                                  <span className="text-end">
                                    {item.Category}
                                  </span>
                                </div>

                                <div className="flex justify-between border-b pb-1">
                                  <span className="font-semibold">
                                    Completed
                                  </span>
                                  <input
                                    type="checkbox"
                                    checked={
                                      selectedCheck[item.POCTaskCode] ===
                                      "Complete"
                                    }
                                    disabled={
                                      role == "guest_timesheet_user" &&
                                      ((timesheetData?.visitData
                                        ?.IVRCallOutRequested == 1 &&
                                        timesheetData?.visitData
                                          ?.VisitEndTime) ||
                                        (timesheetData?.visitData
                                          ?.IVRCallInRequested == 1 &&
                                          timesheetData?.visitData
                                            ?.VisitStartTime))
                                    }
                                    onChange={() =>
                                      handleCheckboxChange(
                                        item.POCTaskCode,
                                        "Complete"
                                      )
                                    }
                                    className="form-check-input"
                                  />
                                </div>

                                <div className="flex justify-between">
                                  <span className="font-semibold">
                                    Client Refused
                                  </span>
                                  <input
                                    type="checkbox"
                                    checked={
                                      selectedCheck[item.POCTaskCode] ===
                                      "Client Refused"
                                    }
                                    disabled={
                                      role == "guest_timesheet_user" &&
                                      ((timesheetData?.visitData
                                        ?.IVRCallOutRequested == 1 &&
                                        timesheetData?.visitData
                                          ?.VisitEndTime) ||
                                        (timesheetData?.visitData
                                          ?.IVRCallInRequested == 1 &&
                                          timesheetData?.visitData
                                            ?.VisitStartTime))
                                    }
                                    onChange={() =>
                                      handleCheckboxChange(
                                        item.POCTaskCode,
                                        "Client Refused"
                                      )
                                    }
                                    className="form-check-input"
                                  />
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </>
                    )}
                    <div>
                      {(!Array.isArray(timesheetData?.duties) ||
                        timesheetData?.duties.length === 0) && (
                        <div className="my-2">
                          <InfoAlert message="Note: Please reach out to your coordinator, as there are no POCs assigned to this patient." />
                        </div>
                      )}
                    </div>
                    <div className="row mt-2 align-items-center sm:justify-start justify-center pb-1">
                      <div className="col-auto">
                        <div className="text-center">
                          <p className="text-start fw-bold mb-0">
                            <label
                              htmlFor=""
                              className="fs-20 text-[#f06548] mr-1"
                            >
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
                              onChange={handleReasonChange}
                              value={selectedReason}
                            >
                              <option value="" selected>
                                Select Reason
                              </option>
                              {timesheetData?.reasons?.map((item) => (
                                <option key={item.Id} value={item.Id}>
                                  {item.ReasonName}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                      {errorMessage?.ReasonNotClockingInOut && (
                        <div className="col-auto p-0">
                          {" "}
                          <p className="invalid-feedback mt-0 block leading-[normal]">
                            {errorMessage?.ReasonNotClockingInOut}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="row">
                      <div className="col-xl-12">
                        <div className="card mb-2 h-inherit">
                          <div className="card-body p-2">
                            <div className="">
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
                                          {data?.customizationField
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
                                                disabled={
                                                  data?.visitData?.TRFlag == 1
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
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr
                                    className={`${
                                      isTab ? "border-bottom-0" : ""
                                    }`}
                                  >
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

                                      {timesheetData?.visitData
                                        ?.CaregiverSignature ? (
                                        <>
                                          <div className="mt-1 border bg-white flex justify-center items-center  border-gray-400 kbw-signature">
                                            <img
                                              src={
                                                timesheetData?.visitData
                                                  ?.CaregiverSignature
                                              }
                                              className="h-[100%]"
                                              alt=""
                                            />
                                          </div>
                                          {errorMessage?.CaregiverSignature && (
                                            <p className="invalid-feedback block leading-[normal]">
                                              {errorMessage?.CaregiverSignature}
                                            </p>
                                          )}
                                        </>
                                      ) : (
                                        <>
                                          <TimesheetSignature
                                            onSave={setCaregiverSignature}
                                            setSignatureError={
                                              setSignatureError
                                            }
                                            isDisabled={isDisabled}
                                            dataName={"CaregiverSignature"}
                                            data={data}
                                            checkCompleteDuties={
                                              checkCompleteDuties?.length
                                            }
                                            MinimumPOCTask={MinimumPOCTask}
                                            MinimumPersonalTask={
                                              MinimumPersonalTask
                                            }
                                            personalTaskCompleteDuties={
                                              personalTaskCompleteDuties?.length
                                            }
                                            selectedReason={selectedReason}
                                            dutiesError={
                                              !Array.isArray(
                                                timesheetData?.duties
                                              ) ||
                                              timesheetData?.duties.length === 0
                                            }
                                            IVRCheck={
                                              timesheetData?.visitData
                                                ?.IVRCallInRequested == 1 ||
                                              timesheetData?.visitData
                                                ?.IVRCallOutRequested == 1
                                            }
                                            getOrgAgenciesTaskIds={
                                              getOrgAgenciesTaskIds
                                            }
                                            pocTask={pocTask}
                                          />

                                          {errorMessage?.CaregiverSignature && (
                                            <p className="invalid-feedback block leading-[normal]">
                                              {errorMessage?.CaregiverSignature}
                                            </p>
                                          )}
                                        </>
                                      )}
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
                                            {data?.customizationField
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
                                                  disabled={
                                                    data?.visitData?.TRFlag == 1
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

                                      {timesheetData?.visitData
                                        ?.PatientSignature ? (
                                        <>
                                          <div className="mt-1  bg-white flex justify-center items-center border border-gray-400 kbw-signature">
                                            <img
                                              src={
                                                timesheetData?.visitData
                                                  ?.PatientSignature
                                              }
                                              className="h-[100%]"
                                              alt=""
                                            />
                                          </div>
                                          {errorMessage?.CaregiverSignature && (
                                            <p className="invalid-feedback block leading-[normal]">
                                              {errorMessage?.CaregiverSignature}
                                            </p>
                                          )}
                                        </>
                                      ) : (
                                        <>
                                          {allowReasonForNoSignature ? (
                                            <div className="text-start">
                                              <label
                                                htmlFor=""
                                                className="text-start mb-0 form-label"
                                              >
                                                Reason For No Signature{" "}
                                                <span className="text-danger">
                                                  *
                                                </span>
                                              </label>
                                              <textarea
                                                name=""
                                                value={noSignatureReason}
                                                placeholder="Reason for No Signature"
                                                onChange={(e) =>
                                                  setNoSignatureReason(
                                                    e.target.value
                                                  )
                                                }
                                                className={`w-100 h-[180px] mt-1 rounded-0 bg-white px-3 py-2 border ${
                                                  errorMessage?.NoSignatureReasonText &&
                                                  "is-invalid"
                                                } `}
                                                id=""
                                              ></textarea>
                                              {errorMessage?.NoSignatureReasonText && (
                                                <p className="invalid-feedback block leading-[normal]">
                                                  {
                                                    errorMessage?.NoSignatureReasonText
                                                  }
                                                </p>
                                              )}
                                            </div>
                                          ) : (
                                            <>
                                              <TimesheetSignature
                                                onSave={setPatientSignature}
                                                setSignatureError={
                                                  setSignatureError
                                                }
                                                isDisabled={isDisabled}
                                                dataName={"PatientSignature"}
                                                data={data}
                                                checkCompleteDuties={
                                                  checkCompleteDuties?.length
                                                }
                                                MinimumPOCTask={MinimumPOCTask}
                                                MinimumPersonalTask={
                                                  MinimumPersonalTask
                                                }
                                                personalTaskCompleteDuties={
                                                  personalTaskCompleteDuties?.length
                                                }
                                                selectedReason={selectedReason}
                                                dutiesError={
                                                  !Array.isArray(
                                                    timesheetData?.duties
                                                  ) ||
                                                  timesheetData?.duties
                                                    .length === 0
                                                }
                                                IVRCheck={
                                                  timesheetData?.visitData
                                                    ?.IVRCallInRequested == 1 ||
                                                  timesheetData?.visitData
                                                    ?.IVRCallOutRequested == 1
                                                }
                                                getOrgAgenciesTaskIds={
                                                  getOrgAgenciesTaskIds
                                                }
                                                pocTask={pocTask}
                                              />

                                              {errorMessage?.PatientSignature && (
                                                <p className="invalid-feedback block leading-[normal]">
                                                  {
                                                    errorMessage?.PatientSignature
                                                  }
                                                </p>
                                              )}
                                            </>
                                          )}
                                        </>
                                      )}
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <SignatureErrorModal
                      error={signatureError}
                      onClose={handleCloseSignatureErrorModal}
                    />

                    {(timesheetData?.visitData?.IVRCallInRequested == 1 &&
                      timesheetData?.visitData?.VisitStartTime) ||
                    (timesheetData?.visitData?.IVRCallOutRequested == 1 &&
                      timesheetData?.visitData?.VisitStartTime) ? (
                      ""
                    ) : token &&
                      jwtDecode(token)?.role == "guest_timesheet_user" &&
                      JSON.parse(localStorage.getItem("authToken"))?.role ===
                        "guest_timesheet_user" ? (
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
                                !Array.isArray(timesheetData?.duties) ||
                                timesheetData?.duties.length === 0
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
                    ) : (
                      ""
                    )}
                  </form>
                </div>
              </div>
            </div>
          )}
        </>
      )}
      <TimesheetHHAPush
        timesheetListFunc={timesheetDataView}
        sendId={id}
        sendData={sendData}
        setTimesheetData={setTimesheetData}
        timesheetData={timesheetData}
        // filters={filters}
      />
      <TimesheetSend
        timesheetListFunc={timesheetDataView}
        sendId={id}
        sendData={sendData}
        // filters={filters}
      />
      <TimesheetSendMail
        timesheetListFunc={timesheetDataView}
        sendMailId={id}
        sendMailData={sendData}
        // filters={filters}
      />

      <TimesheetSendMailPDF
        timesheetListFunc={timesheetDataView}
        sendMailId={id}
        sendMailData={sendData}
        dataView={dataView?.data}
        loader={btnLoader}
        // filters={filters}
      />

      <AddTimesheetNoteModal
        timesheetListFunc={timesheetDataView}
        sendData={sendData}
        // filters={filters}
      />
      <RejectTimesheetModal
        timesheetListFunc={timesheetDataView}
        sendData={sendData}
        setSelectedReason={setSelectedReason}
      />
      <TimesheetClearModal
        sendData={sendData}
        clearTimesheetMgmt={clearTimesheetMgmt}
      />
      <TimesheetChat
        sendChatNumber={sendData?.NotificationTextNumber}
        sendChatData={sendData}
        fetchMessages={fetchMessages}
      />
      <AuditLogModal />

      <TimesheetMarkAsCompletedModal
        sendData={sendData}
        MarkasCompleteTimesheetMgmt={MarkasCompleteTimesheetMgmt}
      />
    </>
  );
}
