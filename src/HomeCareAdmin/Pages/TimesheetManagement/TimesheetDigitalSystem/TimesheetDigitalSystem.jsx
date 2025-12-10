import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import {
  GetAuditLogData,
  GetChatTemplates,
  GetNoteTemplates,
  GetRejectTimesheetTemplates,
  GetRequestEditTemplates,
  TimesheetGetNotes,
  TimeSheetMgmt,
  TimeSheetMgmtChatView,
  TimeSheetMgmtClear,
  TimeSheetMgmtDataView,
  TimeSheetMgmtMarkAsComplete,
} from "../../../../Redux/Thunks/Admin/TimesheetThunks";
import moment from "moment/moment";
import TimesheetDigitalSystemFilter from "./TimesheetDigitalSystemFilter";
import Pagination from "../../../../Utility/Pagination/Pagination";
import Loader from "../../../../Utility/Loader/Loader";
import TimesheetSend from "./TimesheetSend";

import TimesheetSendMail from "./TimesheetSendMail";

import PrintPage from "../PrintPage";
import TimesheetSelectedSend from "./TimesheetSelectedSend";
import TimesheetChat from "./TimesheetChat/TimesheetChat";
import TimesheetSendMailPDF from "./TimesheetSendMailPDF";
import { FaEnvelopeOpenText } from "react-icons/fa";
import UseTitle from "../../../../Utility/UseTitle/UseTitle";
import TimesheetApprovedReq from "./TimesheetApprovedReq";
import NoDataFound from "../../../../Utility/NoDataFound/NoDataFound";
import TimesheetHHAPush from "./TimesheetHHAPush";
import AuditLogModal from "./AuditLogModal";
import TimesheetClearModal from "./TimesheetClearModal";
import { DateFromISOString } from "../../../../Utility/DateTimeFromISOString/DateFromISOString";
import { TimeFromISOString } from "../../../../Utility/DateTimeFromISOString/TimeFromISOString";
import TimesheetAllSend from "./TimesheetAllSend";
import AddTimesheetNoteModal from "./AddTimesheetNoteModal";
import RejectTimesheetModal from "./RejectTimesheetModal";
import ConfirmationModal from "../../../../Utility/ConfirmationModal/ConfirmationModal";
import { UCWords } from "../../../../Utility/UCWords/UCWords";
import TimesheetMarkAsCompletedModal from "./TimesheetMarkAsCompletedModal";

export default function TimesheetDigitalSystem() {
  const dispatch = useDispatch();

  // ReviewNotes:-P1- When displaying date and time, show the time in the browser's local timezone instead of UTC.

  const profile = useSelector((state) => state?.auth?.profile);
  const [searchParams, setSearchParams] = useSearchParams();
  let dataView = useSelector((state) => state?.timesheet?.selectedData?.data); 
  let btnLoader = useSelector(
    (state) => state?.timesheetData?.loading?.TimeSheetMgmtDataView
  );

  // ReviewNotes:-P2- Move Date Format to Config apply to all Components
  // 🟢 Initial State from URL Params
  const [filters, setFilters] = useState({
    VisitStartDate: searchParams.get("ShowStoreTimesheet")
      ? ""
      : searchParams.get("VisitStartDate")
      ? moment(searchParams.get("VisitStartDate")).format("MM/DD/YYYY")
      : moment().subtract(1, "days").format("MM/DD/YYYY"),
    VisitEndDate: searchParams.get("ShowStoreTimesheet")
      ? ""
      : searchParams.get("VisitEndDate")
      ? moment(searchParams.get("VisitEndDate")).format("MM/DD/YYYY")
      : moment().subtract(1, "days").format("MM/DD/YYYY"),
    CaregiverName: searchParams.get("CaregiverName") || "",
    CaregiverCode: searchParams.get("CaregiverCode") || "",
    CaregiverPhone: searchParams.get("CaregiverPhone") || "",
    PatientName: searchParams.get("PatientName") || "",
    PatientStatus: searchParams.get("PatientStatus") || "",
    CaregiverStatus: searchParams.get("CaregiverStatus") || "",
    PatientAdmissionID: searchParams.get("PatientAdmissionID") || "",
    PatientPhoneNumber: searchParams.get("PatientPhoneNumber") || "",
    SSN: searchParams.get("SSN") || "",
    PatientID: searchParams.get("PatientID") || "",
    PatientTeam: searchParams.get("PatientTeam") || "",
    PatientLocation: searchParams.get("PatientLocation") || "",
    PatientBranch: searchParams.get("PatientBranch") || "",
    Discipline: searchParams.get("Discipline") || "",
    MedicaidID: searchParams.get("MedicaidID") || "",
    Coordinators: searchParams.get("Coordinators") || "",
    Contract: searchParams.get("Contract") || "",
    RequestEditStatus: searchParams.get("RequestEditStatus") || "",
    TemplateNotes: searchParams.get("TemplateNotes") || "",
    Offices: searchParams.get("Offices") || "",
    Agency: searchParams.get("Agency") || "",
    TFVisitStartDate: searchParams.get("TFVisitStartDate") || "",
    TFVisitEndDate: searchParams.get("TFVisitEndDate") || "",
    TRFlag: searchParams.get("TRFlag") || "",
    TSFlag: searchParams.get("TSFlag") || "",
    IsPushHHAFlag: searchParams.get("IsPushHHAFlag") || "",
    IsRequestEditFlag: searchParams.get("IsRequestEditFlag") || "",
    IsAddedNotesFlag: searchParams.get("IsAddedNotesFlag") || "",
    // 🟢 Checkbox filters added below
    PrebillingStatus: searchParams.get("PrebillingStatus") === "true",
    MissingAllDuties: searchParams.get("MissingAllDuties") === "true",

    IncompleteEVV: searchParams.get("IncompleteEVV") === "true",
    ShowStoreTimesheet: searchParams.get("ShowStoreTimesheet") || "false",

    Page: searchParams.get("Page") ? Number(searchParams.get("Page")) : 1,
  });

  let { timesheet, loading } = useSelector((state) => state.timesheet);
  const [timesheetData, setTimesheetData] = useState([]);

  // ReviewNotes:-P2- Rename Function to timesheetListByFilter

  const timesheetListFunc = async (data) => {
    const newParams = {};

    // ✅ Convert dates to MM/DD/YYYY format if valid
    Object.keys(data).forEach((key) => {
      const value = data[key];

      newParams[key] = value;
    }); 
    newParams.VisitStartDate = filters.VisitStartDate
      ? moment(filters.VisitStartDate).format("MM/DD/YYYY")
      : "";

    newParams.VisitEndDate = filters.VisitEndDate
      ? moment(filters.VisitEndDate).format("MM/DD/YYYY")
      : ""; 
    if (data?.ShowStoreTimesheet) {
      newParams.ShowStoreTimesheet = searchParams.get("ShowStoreTimesheet");
    } 

    const res = await dispatch(TimeSheetMgmt(newParams)).unwrap(); 
    setTimesheetData(res);
  };

  useEffect(() => {
    timesheetListFunc(filters);
  }, []);

  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  // Handle the change for individual checkboxes
  const handleCheckboxChange = (e, itemUniqueCode) => {
    const checked = e.target.checked;

    if (checked) {
      // Add item to selectedItems
      setSelectedItems((prevSelected) => [...prevSelected, itemUniqueCode]);
    } else {
      // Remove item from selectedItems
      setSelectedItems((prevSelected) =>
        prevSelected.filter((code) => code !== itemUniqueCode)
      );
    }

    // Check if all items are selected or not
    if (timesheetData?.data?.length === selectedItems.length + 1) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }
  };

  // Handle "Select All" checkbox
  const handleSelectAllChange = (e) => {
    const checked = e.target.checked;
    if (checked) {
      const filteredItems = timesheetData?.data
        ?.filter((item) => item.NotificationTextNumber) // Only include items with NotificationTextNumber
        .map((item) => item.UniqueCode);
      setSelectedItems(filteredItems);
    } else {
      setSelectedItems([]);
    }
    setSelectAll(checked);
  };

  const [selectedData, setSelectedData] = useState(null);

  // Handle submit action
  const handleSend = () => {
    const selectedData = timesheetData?.data?.filter((item) =>
      selectedItems.includes(item.UniqueCode)
    );
    // Here you can get the data based on selected items

    if (selectedData.length === 0) {
      setSelectedData(null);
      // ReviewNotes:-P2- Remove normal Alert and Add a Bootstrap Modal
      // alert("Please select at least one item.");
    } else {
      setSelectedData(selectedData);
    }

    // Submit the selected data as needed (e.g., send it to the server)
  };

  // Handle page change (when user clicks next or previous page)
  const handlePageChange = (newPage, row_num) => {
    // Update the filters with the new page
    setFilters((prevFilter) => {
      const updatedFilters = { ...prevFilter, Page: newPage };

      // Update URL with new page
      return updatedFilters;
    });

    setSearchParams((prevParams) => {
      // Create a copy of the current search params
      const updatedParams = new URLSearchParams(prevParams);
      if (filters["Page"]) {
        updatedParams.set("Page", newPage); // Add or update the parameter
      }
      const paramsObject = {};
      updatedParams.forEach((value, key) => {
        paramsObject[key] = value;
      });

      timesheetListFunc(paramsObject);
      // Return the updated params object
      return updatedParams;
    });
  };

  const [copiedCode, setCopiedCode] = useState(null); // Track copied item

  const handleCopy = (code) => {
    const url = `${window.location.origin}/t/${code}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000); // Reset after 2 seconds
      });
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    }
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

  const clearTimesheetMgmt = async (id) => {
    await dispatch(
      TimeSheetMgmtClear({
        id: id,
        buttonKey: `clear-timesheet-${id}`,
      })
    )
      .unwrap()
      .then(() => {
        timesheetListFunc(filters);
        document.getElementById("clear-timesheet-modal-close").click();
      });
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
        timesheetListFunc(filters);
        document
          .getElementById("mark-as-complete-timesheet-modal-close")
          .click();
      });
  };

  const timesheetDataView = async (id, setDownloadLoader) => {
    // API TimeSheetMgmtDataView
    setDownloadLoader(true);
    await dispatch(TimeSheetMgmtDataView({ id }))
      .unwrap()
      .then(() => {
        setDownloadLoader(false);
      })
      .catch(() => {
        setDownloadLoader(false);
      });
  };

  const logDataFunc = async (id) => {
    await dispatch(GetAuditLogData(id)).unwrap();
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
  const getEditRequestTemplates = async () => {
    await dispatch(GetRequestEditTemplates()).unwrap();
  };

  const [sendType, setSendType] = useState("");

  const handleSendAll = async (type) => {
    setSendType(type);
  }; 

  const listColumnsArray = [
    "Agency",
    "Office",
    "Visit ID/Date",
    "Admission ID",
    "Patient Name",
    "Patient Phone",
    "Caregiver Name",
    "Caregiver Phone",
    "Attendance PIN",
    "DOB",
    "Discipline",
    "Caregiver Code",
    "Coord. Name",
    "Schedule Time",
    "Visit Time",
    ...(timesheetData?.DisableEditRequestFlag?.DisableEditRequestFlag
      ? []
      : ["RE"]),
    "TS",
    "TR",
    "HHA",
    "Commands",
  ];
  // ✅ Multi-select dropdown me ye 3 options hide karne hain
  const hiddenDropdownColumns = [
    "TS",
    "TR",
    "HHA",
    "Agency",
    "Office",
    "Commands",
    "Visit ID/Date",
    "RE",
    "Schedule Time",
    "Visit Time",
  ];

  // ✅ Options sirf unhi ke liye bnao jo dropdown me visible hone chahiye
  const lisColumnsOptions =
    listColumnsArray
      ?.filter((item) => !hiddenDropdownColumns.includes(item)) // ye line important hai
      ?.map((item) => ({
        value: item,
        label: item,
      })) || [];

  // 1️⃣ Get saved selection from localStorage (if any)
  const savedColumns =
    JSON.parse(localStorage.getItem("selectedColumns")) || [];

  // 2️⃣ Initialize selected columns (default all selected)
  const [selectedColumns, setSelectedColumns] = useState(
    savedColumns.length > 0
      ? savedColumns
      : lisColumnsOptions.map((opt) => opt.value)
  );
  useEffect(() => {
    const savedColumns =
      JSON.parse(localStorage.getItem("selectedColumns")) || [];

    if (savedColumns.length > 0) {
      // Agar kuch pehle se saved hai, wahi use karo
      setSelectedColumns(savedColumns);
    } else {
      // Otherwise sab select karo (hidden bhi include kar ke)
      const defaultCols = [
        ...lisColumnsOptions.map((opt) => opt.value),
        ...hiddenDropdownColumns,
      ];
      setSelectedColumns(defaultCols);
      localStorage.setItem("selectedColumns", JSON.stringify(defaultCols));
    }
  }, []);

  // 3️⃣ Handle selection change
  const handleColumnsMultiSelectChange = (selected) => {
    // dropdown se selected aayenge — wo TS, TR, HHA ke bina honge
    // lekin un 3 ko automatically preserve karna hai table ke liye
    const allColumns = [
      ...selected,
      ...hiddenDropdownColumns.filter((col) => !selected.includes(col)),
    ];

    setSelectedColumns(allColumns);
    localStorage.setItem("selectedColumns", JSON.stringify(allColumns));
  };

  return (
    <>
      <UseTitle formattedTitle="Digital Timesheet System" />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="mt-20 ">
              <TimesheetDigitalSystemFilter
                setFilters={setFilters}
                filters={filters}
                searchParams={searchParams}
                setSearchParams={setSearchParams}
                timesheetListFunc={timesheetListFunc}
                timesheetData={timesheet}
                handleSend={handleSend}
                selectedData={selectedItems}
                handleSendAll={handleSendAll}
                listColumnsArray={listColumnsArray}
                selectedColumns={selectedColumns}
                handleColumnsMultiSelectChange={handleColumnsMultiSelectChange}
                lisColumnsOptions={lisColumnsOptions}
                hiddenDropdownColumns={hiddenDropdownColumns}
              />

              <div className="row">
                {loading["TimeSheetMgmt"] ? (
                  <div className="col-xl-12 p-0 relative items-center justify-center h-[70vh]">
                    <Loader />
                  </div>
                ) : (
                  <div className="col-xl-12">
                    <div className="card mb-2 h-inherit">
                      <div className="card-body p-2">
                        <div className="table-responsive  custom-scroll">
                          <table className="table table-striped table-bordered table-responsive-sm table-sm">
                            <thead className="table-light  sticky-header">
                              <tr className="bg-green">
                                {/* <th
                                  width="2%"
                                  className="text-start align-middle"
                                >
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    checked={selectAll}
                                    onChange={handleSelectAllChange}
                                  />
                                </th> */}
                                {listColumnsArray.map((column) =>
                                  selectedColumns.includes(column) ? (
                                    <>
                                      <th
                                        key={column}
                                        width={column == "HHA" ? "4%" : ""}
                                        className={
                                          column == "Commands"
                                            ? "text-center width-action-block w-195"
                                            : ""
                                        }
                                      >
                                        {column}
                                      </th>
                                    </>
                                  ) : null
                                )}
                              </tr>
                            </thead>

                            <tbody>
                              {timesheetData?.data?.length > 0 ? (
                                timesheetData.data.map((item, index) => {
                                  const hyperLink = item?.agencyData?.filter(
                                    (innerItem) =>
                                      innerItem?.AgencyId == item?.AgencyID
                                  )?.[0]; 
                                  return (
                                    <tr key={index}>
                                      {/* <td className="text-start">
                                      {item?.NotificationTextNumber && (
                                        <input
                                          className="form-check-input"
                                          type="checkbox"
                                          checked={selectedItems.includes(
                                            item.UniqueCode
                                          )}
                                          onChange={(e) =>
                                            handleCheckboxChange(
                                              e,
                                              item.UniqueCode
                                            )
                                          }
                                        />
                                      )}
                                    </td> */}
                                      {listColumnsArray.map((column) => {
                                        if (!selectedColumns.includes(column))
                                          return null;

                                        switch (column.trim()) {
                                          case "Agency":
                                            return (
                                              <td key={column}>
                                                {item.AgencyName || "N/A"}
                                              </td>
                                            );
                                          case "Office":
                                            return (
                                              <td key={column}>
                                                {item.OfficeName || "N/A"}
                                              </td>
                                            );
                                          case "Visit ID/Date":
                                            return (
                                              <td key={column}>
                                                <strong>{item.VisitID}</strong>
                                                <br />
                                                {DateFromISOString(
                                                  item.VisitDate
                                                )}
                                              </td>
                                            );
                                          case "Admission ID":
                                            return (
                                              <td key={column}>
                                                {item.AdmissionID || "N/A"}
                                              </td>
                                            );
                                          case "Patient Name":
                                            return (
                                              <td key={column}>
                                                {item?.PatientID &&
                                                hyperLink &&
                                                hyperLink?.HHaexchangeUrl ? (
                                                  <a
                                                    href={`${hyperLink?.HHaexchangeUrl?.replace(
                                                      /\/$/,
                                                      ""
                                                    )}/${
                                                      hyperLink.ENTCode
                                                    }/Patient/InternalPatientInfo_ns.aspx?PatientId=${
                                                      item.PatientID
                                                    }`}
                                                    target="_blank"
                                                    className="text-[#0d6efd] text-decoration-underline"
                                                    rel="noopener noreferrer"
                                                  >
                                                    {UCWords(
                                                      item.PatientName
                                                    ) || "N/A"}
                                                  </a>
                                                ) : (
                                                  UCWords(item.PatientName) ||
                                                  "N/A"
                                                )}
                                              </td>
                                            );
                                          case "Patient Phone":
                                            return (
                                              <td key={column}>
                                                {item.HomePhone || "N/A"}
                                              </td>
                                            );
                                          case "Caregiver Name":
                                            return (
                                              <td key={column}>
                                                {item?.AideID != 0 &&
                                                hyperLink &&
                                                hyperLink?.HHaexchangeUrl ? (
                                                  <a
                                                    href={`${hyperLink?.HHaexchangeUrl?.replace(
                                                      /\/$/,
                                                      ""
                                                    )}/${
                                                      hyperLink.ENTCode
                                                    }/Aide/Aide_ns.aspx?AideId=${
                                                      item.AideID
                                                    }`}
                                                    target="_blank"
                                                    className="text-[#0d6efd] text-decoration-underline"
                                                    rel="noopener noreferrer"
                                                  >
                                                    {UCWords(
                                                      item.CaregiverName
                                                    ) || "N/A"}
                                                  </a>
                                                ) : (
                                                  UCWords(item.CaregiverName) ||
                                                  "N/A"
                                                )}
                                              </td>
                                            );
                                          case "Caregiver Phone":
                                            return (
                                              <td key={column}>
                                                {item.NotificationTextNumber ||
                                                  "N/A"}
                                              </td>
                                            );
                                          case "Attendance PIN":
                                            return (
                                              <td key={column}>
                                                {item.TimeAndAttendancePIN ||
                                                  "N/A"}
                                              </td>
                                            );
                                          case "DOB":
                                            return (
                                              <td key={column}>
                                                {DateFromISOString(
                                                  item.DateofBirth
                                                )}
                                              </td>
                                            );
                                          case "Discipline":
                                            return (
                                              <td key={column}>
                                                {item.BranchName || "N/A"}
                                              </td>
                                            );
                                          case "Caregiver Code":
                                            return (
                                              <td key={column}>
                                                {item.CaregiverCode || "N/A"}
                                              </td>
                                            );
                                          case "Coord. Name":
                                            return (
                                              <td key={column}>
                                                {item.Coordinators || "N/A"}
                                              </td>
                                            );
                                          case "Schedule Time":
                                            return (
                                              <td key={column}>
                                                {TimeFromISOString(
                                                  item.ScheduledStartTime
                                                )}{" "}
                                                <br />
                                                {TimeFromISOString(
                                                  item.ScheduledEndTime
                                                )}
                                              </td>
                                            );
                                          case "Visit Time":
                                            return (
                                              <td key={column}>
                                                {item.VisitStartTime &&
                                                  TimeFromISOString(
                                                    item.VisitStartTime
                                                  )}{" "}
                                                <br />
                                                {item.VisitEndTime &&
                                                  TimeFromISOString(
                                                    item.VisitEndTime
                                                  )}
                                              </td>
                                            );
                                          case "RE":
                                            return (
                                              <td key={column}>
                                                <div className="flex pb-1 gap-1 items-center">
                                                  {item.IVRCallInRequested ==
                                                  1 ? (
                                                    <>
                                                      <button
                                                        className="btn btn-success text-nowrap btn-sm"
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#approve-request-modal"
                                                        onClick={() => {
                                                          getSendData({
                                                            ...item,
                                                            IVRCallInRequestedReason: true,
                                                            IVRCallOutRequestedReason: false,
                                                          });
                                                          getEditRequestTemplates();
                                                        }}
                                                      >
                                                        Approve IVR Call In
                                                      </button>
                                                      {item?.IVRCallInRequestedReason && (
                                                        <span>
                                                          <i
                                                            className="ri-eye-line text-[15px] bg-gray-300 p-1 h-[20px] w-[20px] rounded text-[#000] cursor-pointer"
                                                            data-tooltip={
                                                              "Note: " +
                                                              item?.IVRCallInRequestedReason
                                                            }
                                                          ></i>
                                                        </span>
                                                      )}
                                                    </>
                                                  ) : item.IVRCallInRequested ==
                                                    2 ? (
                                                    <span className="px-2 py-1 rounded text-white text-[10px] !flex items-center bg-[#008001]">
                                                      Call In Approved
                                                    </span>
                                                  ) : item.IVRCallInRequested ==
                                                    3 ? (
                                                    <span className="px-2 py-1 rounded text-white text-[10px] !flex items-center bg-red-500">
                                                      Call In Rejected
                                                    </span>
                                                  ) : (
                                                    ""
                                                  )}
                                                </div>
                                                <div className="flex gap-1 items-center">
                                                  {item.IVRCallOutRequested ==
                                                  1 ? (
                                                    <>
                                                      <button
                                                        className="btn btn-success btn-sm"
                                                        data-bs-toggle="modal"
                                                        data-bs-target="#approve-request-modal"
                                                        onClick={() => {
                                                          getSendData({
                                                            ...item,
                                                            IVRCallOutRequestedReason: true,
                                                            IVRCallInRequestedReason: false,
                                                          });
                                                          getEditRequestTemplates();
                                                        }}
                                                      >
                                                        Approve IVR Call Out
                                                      </button>
                                                      {item?.IVRCallOutRequestedReason && (
                                                        <span>
                                                          <i
                                                            className="ri-eye-line text-[15px] bg-gray-300 p-1 h-[20px] w-[20px] rounded text-[#000] cursor-pointer"
                                                            data-tooltip={
                                                              "Note: " +
                                                              item?.IVRCallOutRequestedReason
                                                            }
                                                          ></i>
                                                        </span>
                                                      )}
                                                    </>
                                                  ) : item.IVRCallOutRequested ==
                                                    2 ? (
                                                    <span className="px-2 py-1 rounded text-white text-[10px] !flex items-center bg-[#008001]">
                                                      Call Out Approved
                                                    </span>
                                                  ) : item.IVRCallOutRequested ==
                                                    3 ? (
                                                    <span className="px-2 py-1 rounded text-white text-[10px] !flex items-center bg-red-500">
                                                      Call Out Rejected
                                                    </span>
                                                  ) : (
                                                    ""
                                                  )}
                                                </div>
                                              </td>
                                            );
                                          case "TS":
                                            return (
                                              <td
                                                key={column}
                                                className={`${
                                                  item.TSFlag == 0 ||
                                                  !item.TSFlag
                                                    ? "!bg-[#ffff00] text-dark"
                                                    : "!bg-[#008001] text-white"
                                                }`}
                                              >
                                                {item.TSFlag == 0 ||
                                                !item.TSFlag
                                                  ? "No"
                                                  : "Yes"}
                                              </td>
                                            );
                                          case "TR":
                                            return (
                                              <td
                                                key={column}
                                                className={`${
                                                  item.TRFlag == 0 ||
                                                  !item.TRFlag
                                                    ? "!bg-[#ffff00] text-dark"
                                                    : "!bg-[#008001] text-white"
                                                }`}
                                              >
                                                {item.TRFlag == 0 ||
                                                !item.TRFlag
                                                  ? "No"
                                                  : "Yes"}
                                              </td>
                                            );
                                          case "HHA":
                                            return (
                                              <td
                                                key={column}
                                                className={`${
                                                  item.IsPushHHAFlag == 0 ||
                                                  !item.IsPushHHAFlag
                                                    ? "!bg-[#ffff00] text-dark"
                                                    : "!bg-[#008001] text-white"
                                                }`}
                                              >
                                                {item.IsPushHHAFlag == 0 ||
                                                !item.IsPushHHAFlag
                                                  ? "No"
                                                  : "Yes"}
                                              </td>
                                            );
                                          case "Commands":
                                            return (
                                              <td className="sm-btn text-end action-buttons">
                                                {item?.NotificationTextNumber && (
                                                  <button
                                                    type="button"
                                                    data-tooltip="Chat Timesheet"
                                                    onClick={() => {
                                                      getSendData(item),
                                                        fetchMessages(
                                                          item?.NotificationTextNumber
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
                                                  onClick={() =>
                                                    handleCopy(item.UniqueCode)
                                                  }
                                                  className="btn btn-info btn-info-new btn-sm me-1"
                                                  data-tooltip="Copy Timesheet"
                                                  disabled={
                                                    copiedCode ===
                                                    item.UniqueCode
                                                  }
                                                >
                                                  {copiedCode ===
                                                  item.UniqueCode ? (
                                                    <i className="ri-check-line label-icon align-middle" />
                                                  ) : (
                                                    <i className="ri-file-copy-line label-icon align-middle" />
                                                  )}
                                                </button> 
                                                <button
                                                  onClick={() =>
                                                    window.open(
                                                      `/t/${item.UniqueCode}${
                                                        location.search
                                                      }${
                                                        location.search
                                                          ? "&"
                                                          : "?"
                                                      }PageNum=${item?.row_num}`
                                                    )
                                                  }
                                                  data-tooltip="View Timesheet"
                                                  className="btn btn-success btn-success-new btn-sm me-1"
                                                >
                                                  <i className="ri-eye-line label-icon align-middle" />
                                                </button>
                                                <button
                                                  type="button"
                                                  className="btn btn-primary btn-primary-new btn-sm me-1"
                                                  data-tooltip="Send Timesheet"
                                                  data-bs-target={
                                                    item.TRFlag == 0 ||
                                                    !item.TRFlag
                                                      ? "#send-phone-timesheet-modal"
                                                      : ""
                                                  }
                                                  data-bs-toggle="modal"
                                                  onClick={() =>
                                                    getSendData(item)
                                                  }
                                                  disabled={
                                                    item.TRFlag == 0 ||
                                                    !item.TRFlag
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
                                                    item.TRFlag == 0 ||
                                                    !item.TRFlag
                                                      ? "#send-mail-timesheet-modal"
                                                      : ""
                                                  }
                                                  data-bs-toggle="modal"
                                                  onClick={() =>
                                                    getSendData(item)
                                                  }
                                                  disabled={
                                                    item.TRFlag == 0 ||
                                                    !item.TRFlag
                                                      ? false
                                                      : true
                                                  }
                                                >
                                                  <i className="ri-mail-line label-icon align-middle" />
                                                </button>

                                                {item.TRFlag == 1 && (
                                                  <>
                                                    <button
                                                      type="button"
                                                      className="btn btn-danger btn-danger-new btn-sm me-1"
                                                      data-tooltip="HHA Push"
                                                      onClick={() =>
                                                        getSendData(item)
                                                      }
                                                      data-bs-target="#hha-push-modal"
                                                      data-bs-toggle="modal"
                                                      disabled={
                                                        item.IsPushHHAFlag == 1
                                                          ? true
                                                          : false
                                                      }
                                                    >
                                                      <i className="ri-share-forward-fill label-icon align-middle" />
                                                    </button> 
                                                    <PrintPage
                                                      id={item.UniqueCode}
                                                      data={item}
                                                      timesheetDataView={
                                                        timesheetDataView
                                                      }
                                                      dataView={dataView}
                                                    />
                                                    <button
                                                      type="button"
                                                      className="btn btn8 btn-dark btn-sm me-1"
                                                      data-toggle="tooltip"
                                                      data-tooltip="Mail Timesheet"
                                                      data-bs-target={
                                                        "#send-mail-pdf-modal"
                                                      }
                                                      data-bs-toggle="modal"
                                                      onClick={() => {
                                                        getSendData(item),
                                                          timesheetDataView(
                                                            item.UniqueCode
                                                          );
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
                                                      onClick={() =>
                                                        getSendData(item)
                                                      }
                                                    >
                                                      <i className="ri-eraser-fill label-icon text-white align-middle" />
                                                    </button>
                                                    <button
                                                      type="button"
                                                      className="btn btn-danger btn-danger-new  btn-sm me-1"
                                                      data-tooltip="Reject Timesheet"
                                                      onClick={() => {
                                                        getSendData(item);
                                                        getRejectTimesheetTemplates();
                                                      }}
                                                      data-bs-toggle="modal"
                                                      data-bs-target="#reject-timesheet-modal"
                                                    >
                                                      <i className="ri-close-circle-line label-icon text-white align-middle" />
                                                    </button>
                                                    {profile?.TimesheetMarkAsCompleted ===
                                                      1 && (
                                                      <button
                                                        type="button"
                                                        disabled={
                                                          item.IsPushHHAFlag ==
                                                          1
                                                            ? true
                                                            : false
                                                        }
                                                        className="btn btn-success btn-success-new btn-sm me-1"
                                                        data-tooltip="Mark as Completed"
                                                        onClick={() =>
                                                          getSendData(item)
                                                        }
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
                                                    getSendData(item),
                                                      getNotes(item.UniqueCode);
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
                                                    getSendData(item),
                                                      logDataFunc(item.VisitID);
                                                  }}
                                                  data-bs-toggle="modal"
                                                  data-bs-target="#log-modal"
                                                >
                                                  <i className="ri-login-box-line label-icon text-white align-middle" />
                                                </button>
                                              </td>
                                            );
                                          default:
                                            return null;
                                        }
                                      })}
                                    </tr>
                                  );
                                })
                              ) : (
                                <NoDataFound
                                  colSpan={selectedColumns.length}
                                  content="No Data Found"
                                />
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* container-fluid */}
              <Pagination
                handlePageChange={handlePageChange}
                listingData={timesheetData?.data}
                totalResults={timesheetData?.total}
                totalPages={timesheetData?.totalPages}
                currentPage={timesheetData?.currentPage}
              />
            </div>
          </div>
          {/* End Page-content */}
        </div>
      </div>
      <TimesheetSelectedSend
        timesheetListFunc={timesheetListFunc}
        filters={filters}
        data={selectedData}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
        setSelectedData={setSelectedData}
        selectedData={selectedData}
        setSelectAll={setSelectAll}
      />
      <TimesheetHHAPush
        timesheetListFunc={timesheetListFunc}
        sendId={sendData?.UniqueCode}
        sendData={sendData}
        filters={filters}
        setTimesheetData={setTimesheetData}
        timesheetData={timesheetData}
      />
      <TimesheetSend
        timesheetListFunc={timesheetListFunc}
        sendId={sendData?.UniqueCode}
        sendData={sendData}
        filters={filters}
      />
      <TimesheetSendMail
        timesheetListFunc={timesheetListFunc}
        sendMailId={sendData?.UniqueCode}
        sendMailData={sendData}
        filters={filters}
      />
      <TimesheetSendMailPDF
        timesheetListFunc={timesheetListFunc}
        sendMailId={sendData?.UniqueCode}
        sendMailData={sendData}
        dataView={dataView}
        loader={btnLoader}
        filters={filters}
      />
      <TimesheetApprovedReq
        setTimesheetData={setTimesheetData}
        timesheetData={timesheetData}
        timesheetListFunc={timesheetListFunc}
        sendData={sendData}
        filters={filters}
      />
      <AddTimesheetNoteModal
        timesheetListFunc={timesheetListFunc}
        sendData={sendData}
        filters={filters}
      />
      <RejectTimesheetModal
        timesheetListFunc={timesheetListFunc}
        sendData={sendData}
        filters={filters}
      />

      {/* Chat model start  */}

      <TimesheetChat
        sendChatNumber={sendData?.NotificationTextNumber}
        sendChatData={sendData}
        fetchMessages={fetchMessages}
      />
      <AuditLogModal />
      <TimesheetClearModal
        sendData={sendData}
        clearTimesheetMgmt={clearTimesheetMgmt}
      />
      <TimesheetAllSend
        handleSendAll={handleSendAll}
        sendType={sendType}
        setSendType={setSendType}
        filters={filters}
        timesheetData={timesheet}
      />

      <ConfirmationModal
        confirmButtonText="Ok"
        dontShow={true}
        modalId={"check-selected-timesheet-modal"}
        title="Select Timesheet"
        message={"Please select at least one Timesheet."}
      />
      <TimesheetMarkAsCompletedModal
        sendData={sendData}
        MarkasCompleteTimesheetMgmt={MarkasCompleteTimesheetMgmt}
      />
      {/* Chat model start  */}
    </>
  );
}
