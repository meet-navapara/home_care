import React, { useEffect, useRef, useState } from "react";
import "./AIStaffingAgent.css";
import avatar from "../../../assets/images/avatar-1.jpg";
import ListView from "./ListView/ListView";
import CaregiverPatientsDataModal from "./CaregiverPatientsDataModal";
import HHALookupModal from "./HHALookupModal";
import { motion, AnimatePresence } from "framer-motion";
import InterestedCaregivers from "../AIStaffingAgent/InterestedCaregivers/InterestedCaregivers";
import SetupScriptModal from "./SetupScriptModal";
import SetupScript from "./SetupScript";
import Dashboard from "./Dashboard";
import { useDispatch, useSelector } from "react-redux";
import {
  CaregiverByFilterGet,
  GetCaregiverList,
  GetPatientList,
} from "../../../Redux/Thunks/Admin/AIStaffingAgentThunk";
import { useSearchParams } from "react-router-dom";
import FillSpecificModel from "./FillSpecificModel";
import FillMasterWeekModal from "./FillMasterWeek";
import { GetTotalMinutes } from "../../../Redux/Thunks/Admin/AIWorkFlowAgentThunks";
import Loader from "../../../Utility/Loader/Loader";
import CaregiverInterested from "./CaregiverInterested";
import PendingPlacement from "./PendingPlacement";

export default function AIStaffingAgent() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [caregiverPatientsLabel, setCaregiverPatientsLabel] = useState("");
  const [selectedCaregiverId, setSelectedCaregiverId] = useState(null);
  const [showFillSpecific, setShowFillSpecific] = useState(false);
  const [showFillMasterWeek, setShowFillMasterWeek] = useState(false);

  // Active tab ko URL se initialize karo
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") || "dashboard"
  );
  const showMinutes = useSelector(
    (state) => state?.aiWorkflowAgent?.get_total_minutes
  );
  console.log("showMinutes", showMinutes);
  const minuteLoader = useSelector(
    (state) => state?.aiWorkflowAgent?.loading?.GetTotalMinutes
  );
  console.log("searchParams.get", searchParams.get("Radius"));
  const [filterData, setFilterData] = useState({
    tab: searchParams.get("tab") || "dashboard",
    Search: searchParams.get("Search") || "",
    Language: searchParams.get("Language") || [],
    Days: searchParams.get("Days") || [],
    Address: searchParams.get("Address") || "",
    ZipCode: searchParams.get("ZipCode") || "",
    Latitude: searchParams.get("Latitude") || "",
    Longitude: searchParams.get("Longitude") || "",
    Radius: searchParams.get("Radius") || "",
    Pools: searchParams.get("Pools") || "",
    AvailabilityStartTime: searchParams.get("AvailabilityStartTime") || "",
    AvailabilityEndTime: searchParams.get("AvailabilityEndTime") || "",
    EmploymentType: searchParams.get("EmploymentType") || "",
    Gender: searchParams.get("Gender") || "",
    Status: searchParams.get("Status") || "",
    NoScheduledShifts: searchParams.get("NoScheduledShifts") || false,
    ShiftEnding: searchParams.get("ShiftEnding") || false,
    Page: searchParams.get("Page") || 1,
  });

  useEffect(() => {
    dispatch(GetTotalMinutes());
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    const newParams = new URLSearchParams();
    newParams.set("tab", tabId);
    setSearchParams(newParams);
  };
  const hasLocation = (() => {
    if (!searchParams) return false;
    const get = (k) => {
      if (typeof searchParams.get === "function") return searchParams.get(k);
      return searchParams[k];
    };
    const address = (get("Address") || "").trim();
    const zip = (get("ZipCode") || "").trim();
    const radiusRaw = (get("Radius") || "").toString().trim();
    const latRaw = (get("AddressLat") || "").toString().trim();
    const lngRaw = (get("AddressLng") || "").toString().trim();
    if (address) return true;
    if (zip) return true;
    if (radiusRaw && !Number.isNaN(Number(radiusRaw))) return true;
    if (latRaw && lngRaw) {
      const lat = Number(latRaw);
      const lng = Number(lngRaw);
      if (!Number.isNaN(lat) && !Number.isNaN(lng)) return true;
    }
    return false;
  })();

  const getCaregiverList = async (data) => {
    if (data && data.tab) {
      delete data.tab;
    }
    await dispatch(GetCaregiverList(data));
  };

  const getCaregiverByFilter = async (data) => {
    if (data && data.tab) {
      delete data.tab;
    }
    await dispatch(CaregiverByFilterGet(data));
  };

  const getPatientList = async (data) => {
    if (data && data.tab) {
      delete data.tab;
    }
    await dispatch(GetPatientList(data));
  };

  const caregiverPatientsChange = (title) => {
    setCaregiverPatientsLabel(title || "Caregivers");
    if (title != "Patients") {
      getCaregiverByFilter(filterData);
    } else {
      getPatientList(filterData);
    }
  };

  useEffect(() => {
    if (hasLocation) {
      getCaregiverList(filterData);
    }
  }, []);

  const loadCountRef = useRef(0);

  useEffect(() => {
    loadCountRef.current = loadCountRef.current + 1;
    console.log("GoogleMapsLoader123 called:", loadCountRef.current, "times");
  });
  // const { isLoaded, error } = GoogleMapsLoader(
  //   import.meta.env.VITE_GOOGLE_MAP_KEY,
  //   ["places"]
  // );

  const tabs = [
    {
      id: "dashboard",
      title: "Ai Staffing Agent",
      content: (
        <Dashboard
          caregiverPatientsChange={caregiverPatientsChange}
          getCaregiverList={getCaregiverList}
          setFilterData={setFilterData}
          filterData={filterData}
          setSearchParams={setSearchParams}
          searchParams={searchParams}
          selectedCaregiverId={selectedCaregiverId}
          setSelectedCaregiverId={setSelectedCaregiverId}
          hasLocation={hasLocation}
          showFillMasterWeek={showFillMasterWeek}
          setShowFillMasterWeek={setShowFillMasterWeek}
          showFillSpecific={showFillSpecific}
          setShowFillSpecific={setShowFillSpecific}
          // isLoaded={isLoaded}
          // error={error}
        />
      ),
    },
    {
      id: "call-logs",
      title: "Setup",
      content: <SetupScript />,
    },
    {
      id: "message-logs",
      title: "Log",
      content: <InterestedCaregivers />,
    },
    {
      id: "interested-caregivers",
      title: "Interested Caregivers",
      content: <CaregiverInterested />,
    },
    {
      id: "pending-placements",
      title: "Pending Placements",
      content: <PendingPlacement />,
    },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <>
      <div className="main-content">
        <div className="page-content ">
          {minuteLoader ? (
            <div className="relative h-[80vh]">
              <Loader />
            </div>
          ) : (
            <div className="container-fluid">
              <div className="flex gap-2 mb-2 justify-end">
                <label
                  htmlFor=""
                  className="text-[15px]  rounded text-[#09b570] p-1"
                >
                  <i className="ri-time-line  text-[18px] "></i> Total Minutes
                  Used: {showMinutes?.UsedMinutes}
                </label>
                <label
                  htmlFor=""
                  className="text-[15px]  rounded text-[#0a91d5]   p-1"
                >
                  <i className="ri-hourglass-line text-[18px]"></i> Total
                  Minutes Left: {showMinutes?.LeftMinutes}
                </label>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div
                  className="tab-pane fade show active"
                  id="pills-home"
                  role="tabpanel"
                  aria-labelledby="pills-home-tab"
                  tabIndex={0}
                >
                  <div className="flex space-x-4 border-b border-gray-200 border-2 mb-2 border-[#cecece] rounded">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        className={`py-2 px-4 font-medium text-[15px] ${
                          activeTab === tab.id
                            ? "text-blue-600 border-b-2 border-blue-600 bg-[#2563eb17]"
                            : "text-gray-500 hover:text-blue-500"
                        }`}
                      >
                        {tab.title}
                      </button>
                    ))}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTab.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="my-3"
                    >
                      {currentTab.content}
                    </motion.div>
                  </AnimatePresence>
                </div>
                <ListView />
              </div>
            </div>
          )}
        </div>
      </div>
      <div
        className="modal fade zoomIn"
        id="caregiverMap"
        tabIndex={-1}
        aria-labelledby="createFolderModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-lg w-max-650">
          <div className="modal-content">
            <div className="modal-header px-3 py-2 bg-success-subtle brn-bg">
              <h5 className="modal-title" id="createFolderModalLabel">
                Chat
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                id="addFolderBtn-close"
                aria-label="Close"
              />
            </div>
            <div className="msg-head pt-2 pb-2">
              <div className="row">
                <div className="col-12">
                  <div className="d-flex align-items-center">
                    <span className="chat-icon">
                      <img
                        className="img-fluid"
                        src="https://mehedihtml.com/chatbox/assets/img/arroleftt.svg"
                        alt="image title"
                      />
                    </span>
                    <div className="flex-shrink-0">
                      <img
                        className="rounded-circle header-profile-user me-2"
                        src={avatar}
                        alt="Header Avatar"
                      />
                    </div>
                    <div className="flex-grow-1 ms-3">
                      <h3>
                        Robert{" "}
                        <span className="fw-normal text-[14px]">(10001)</span>{" "}
                        <span className="fw-normal text-[14px]">
                          75 3rd Ave, New York, NY 10003, USA
                        </span>{" "}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-body p-0">
              <div className="msg-body px-3">
                <ul>
                  <li className="sender">
                    <p> Hey, Are you there? </p>
                    <span className="time">10:06 am</span>
                  </li>
                  <li className="sender">
                    <p>
                      {" "}
                      Hi, welcome to SimpleChat! Go ahead and send me a message.{" "}
                    </p>
                    <span className="time">10:16 am</span>
                  </li>
                  <li className="repaly">
                    <p> Tempora nesciunt dicta aliquid iste.</p>
                    <span className="time">10:20 am</span>
                  </li>
                  <li className="sender">
                    <p> Hey, Are you there? </p>
                    <span className="time">10:06 am</span>
                  </li>
                  <li className="repaly">
                    <p>
                      Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                      Tempora nesciunt.
                    </p>
                    <span className="time">10:20 am</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="send-box">
              <form
                action
                data-np-autofill-form-type="other"
                data-np-checked={1}
                data-np-watching={1}
              >
                <div className="row w-100 mx-auto">
                  <div className="col-7 pe-0 w-63">
                    <label className="form-label mb-0">Type your message</label>
                    <textarea
                      rows={3}
                      className="form-control p-2 w-100"
                      name="comment"
                      placeholder="Message"
                      defaultValue={""}
                    />
                  </div>
                  <div className="col-3 pe-0 w-20">
                    <label className="form-label mb-0" />
                    <div className="bg-white border text-center pt-2 pb-2">
                      <label className="form-label mb-0">Secure Message?</label>
                      <div
                        className="btn-group btn-group-sm"
                        role="group"
                        aria-label="Basic radio toggle button group"
                      >
                        <input
                          type="radio"
                          className="btn-check"
                          name="chatSecureMessage"
                          id="chatSecureMessageYes"
                          autoComplete="on"
                          defaultChecked
                        />
                        <label
                          className="btn btn-outline-primary"
                          htmlFor="chatSecureMessageYes"
                        >
                          Yes
                        </label>
                        <input
                          type="radio"
                          className="btn-check"
                          name="chatSecureMessage"
                          id="chatSecureMessageNo"
                          autoComplete="off"
                        />
                        <label
                          className="btn btn-outline-primary"
                          htmlFor="chatSecureMessageNo"
                        >
                          No
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="col-2 d-flex align-items-center">
                    <button
                      type="button"
                      className="flex shrink-0 items-center"
                    >
                      <i className="fa fa-paper-plane" aria-hidden="true" />{" "}
                      Send
                    </button>
                  </div>
                  <div className="col-12 mt-2">
                    <div className="row align-items-start"></div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <HHALookupModal />
      <SetupScriptModal />
      <FillSpecificModel
        selectedCaregiverId={selectedCaregiverId}
        setSelectedCaregiverId={setSelectedCaregiverId}
        isOpen={showFillSpecific}
        onClose={() => setShowFillSpecific(false)}
      />
      <div
        className="offcanvas caregiver-map-view offcanvas-end "
        tabIndex={-1}
        id="aiOffcanvas"
        aria-labelledby="aiOffcanvasLabel"
      >
        <div className="offcanvas-header py-2 call-view-title">
          <h5 className="offcanvas-title text-white" id="offcanvasExampleLabel">
            Kelvin Smith
          </h5>
          <button
            type="button"
            className="btn-close btn-close-view-call"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body">
          <h4 className="text-theme-grey mb-1 fw-semibold">Recording</h4>
          <div className="player-page">
            <div className="player-box">
              <div className="audio-player">
                <audio
                  src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                  auto
                />
                {!isPlaying && (
                  <div
                    className="player-button"
                    id="play"
                    onClick={() => setIsPlaying(true)}
                  >
                    <i className="ri ri-play-fill font-18 text-white" />
                  </div>
                )}
                {isPlaying && (
                  <div
                    className="player-button"
                    id="pause"
                    onClick={() => setIsPlaying(false)}
                  >
                    <i className="ri ri-pause-fill font-18 text-white" />
                  </div>
                )}
                <div className="progress-bar mb-0" id="progressbar">
                  <div className="current" id="progress" />
                </div>
                <div className="time">
                  <span id="duration">00:00</span> /{" "}
                  <span id="sumduration">00:00</span>
                </div>
              </div>
            </div>
          </div>
          <div className="call-logs mt-4">
            <div className="border rounded-lg shadow-sm bg-white rounded overflow-hidden">
              <h3 className="mb-2 text-[18px] py-3 px-3 font-semibold text-dark bg-light flex items-center gap-2">
                <i className="ri-file-list-3-line text-dark" /> Transcript
              </h3>
              <div className="space-y-3 p-3 call-logs-transcript">
                <div className="call-transcript-block">
                  <h2 className="text-[15px] font-medium mb-0 text-theme-one">
                    Robert{" "}
                    <span className="float-end text-muted text-[13px] mt-1">
                      [00:00]
                    </span>
                  </h2>
                  <p className="text-[13px] text-sm text-gray-700 mb-0">
                    Hello, John, how are you?
                  </p>
                </div>
                <div className="call-transcript-block">
                  <h2 className="text-[15px] mb-0 font-medium text-danger">
                    User{" "}
                    <span className="float-end text-muted text-[13px] mt-1">
                      [00:20]
                    </span>
                  </h2>
                  <p className="text-[13px] text-sm text-gray-700 mb-0">
                    I am fine.
                  </p>
                </div>
                <div className="call-transcript-block">
                  <h2 className="text-[15px] font-medium mb-0 text-theme-one">
                    Robert{" "}
                    <span className="float-end text-muted text-[13px] mt-1">
                      [00:30]
                    </span>
                  </h2>
                  <p className="text-[13px] text-sm text-gray-700 mb-0">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  </p>
                </div>
                <div className="call-transcript-block">
                  <h2 className="text-[15px] mb-0 font-medium text-danger">
                    User{" "}
                    <span className="float-end text-muted text-[13px] mt-1">
                      [00:40]
                    </span>
                  </h2>
                  <p className="text-[13px] text-sm text-gray-700 mb-0">
                    I am fine again.
                  </p>
                </div>
                <div className="call-transcript-block">
                  <h6 className="text-[15px] font-medium mb-0 text-theme-one">
                    Robert{" "}
                    <span className="float-end text-muted text-[13px] mt-1">
                      [00:50]
                    </span>
                  </h6>
                  <p className="text-[13px] text-sm text-gray-700 mb-0">
                    Consectetur molestiae adipisci aliquid dolore laboriosam.
                  </p>
                </div>
                <div className="call-transcript-block">
                  <h2 className="text-[15px] mb-0 font-medium text-danger">
                    User{" "}
                    <span className="float-end text-muted text-[13px] mt-1">
                      [00:55]
                    </span>
                  </h2>
                  <p className="text-[13px] text-sm text-gray-700 mb-0">
                    I am fine again.
                  </p>
                </div>
                <div className="call-transcript-block">
                  <h6 className="text-[15px] font-medium mb-0 text-theme-one">
                    Robert{" "}
                    <span className="float-end text-muted text-[13px] mt-1">
                      [00:58]
                    </span>
                  </h6>
                  <p className="text-[13px] text-sm text-gray-700 mb-0">
                    Consectetur molestiae adipisci aliquid dolore laboriosam.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CaregiverPatientsDataModal
        caregiverPatientsLabel={caregiverPatientsLabel}
        getCaregiverByFilter={getCaregiverByFilter}
        getPatientList={getPatientList}
        filterData={filterData}
      />
      <FillMasterWeekModal
        isOpen={showFillMasterWeek}
        onClose={() => setShowFillMasterWeek(false)}
      />
    </>
  );
}
