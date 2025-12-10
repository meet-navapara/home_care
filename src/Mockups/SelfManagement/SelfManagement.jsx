import { useState } from "react";
import "./SelfManagement.css";
import avatar from "../../assets/images/avatar-1.jpg";
import ListView from "./ListView/ListView";
import CaregiverPatientsDataModal from "./CaregiverPatientsDataModal";
import HHALookupModal from "./HHALookupModal";
import { motion, AnimatePresence } from "framer-motion";
import InterestedCaregivers from "../SelfManagement/InterestedCaregivers/InterestedCaregivers";
import SetupScriptModal from "./SetupScriptModal";
import SetupScript from "./SetupScript";
import Dashboard from "./Dashboard";
import FillSpecificShiftModal from "./FillSpecificShiftModal";

export default function SelfManagement() {
  const tabs = [
    {
      id: "dashboard",
      title: "Ai Staffing Agent",
      content: <Dashboard />,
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
  ];

  // Initialize activeTab from URL query parameter 'tab' or default to 'tab1'
  const [activeTab, setActiveTab] = useState("dashboard");
  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];
  const [isPlaying, setIsPlaying] = useState(false);
  const [caregiverPatientsLabel, setCaregiverPatientsLabel] = useState("");

  const caregiverPatientsChange = (title) => {
    setCaregiverPatientsLabel(title || "");
  };
  return (
    <>
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="flex gap-2 mb-2 justify-end">
              <label
                htmlFor=""
                className="text-[15px]  rounded text-[#09b570] p-1"
              >
                {" "}
                <i className="ri-time-line  text-[18px] "></i> Total Minutes
                Used: 125
              </label>
              <label
                htmlFor=""
                className="text-[15px]  rounded text-[#0a91d5]   p-1"
              >
                {" "}
                <i className="ri-hourglass-line text-[18px]"></i> Total Minutes
                Left: 110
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
                      onClick={() => setActiveTab(tab.id)}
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

                {/* <MapMetrics caregiverPatientsChange={caregiverPatientsChange} />
                <CaregiverList /> */}
              </div>
              <ListView />
            </div>
          </div>
        </div>
        {/* End Page-content */}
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

      {/* fill specify shift modal */}
      <FillSpecificShiftModal />
      {/* Offcanvas */}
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
      />
    </>
  );
}
