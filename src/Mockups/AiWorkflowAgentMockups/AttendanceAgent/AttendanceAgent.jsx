import React, { useEffect, useRef, useState } from "react";
import Dashboard from "./Dashboard/Dashboard";
import { motion, AnimatePresence } from "framer-motion";
import CallLogs from "./CallLogs/CallLogs";
import Messages from "./Messages/Messages";
import CallConfiguration from "./CallConfiguration/CallConfiguration";

export default function AttendanceAgent() {
  const tabs = [
    {
      id: "tab1",
      title: "Dashboard",
      content: <Dashboard />,
    },
    {
      id: "tab2",
      title: "Call Logs",
      content: <CallLogs />,
    },
    {
      id: "tab3",
      title: "Messaging Logs",
      content: <Messages />,
    },
    {
      id: "tab4",
      title: "Call Configuration",
      content: <CallConfiguration />,
    },
  ];

  const [activeTab, setActiveTab] = useState("tab1");
  const currentTab = tabs.find((tab) => tab.id === activeTab);

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const updateTime = () => setCurrentTime(audio.currentTime);
      audio.addEventListener("timeupdate", updateTime);
      audio.addEventListener("loadedmetadata", () =>
        setDuration(audio.duration)
      );
      return () => {
        audio.removeEventListener("timeupdate", updateTime);
      };
    }
  }, [isPlaying]);

  const progress = Math.round((currentTime / duration) * 100);

  <div
    className={`h-2 bg-yellow-600 ${
      progress >= 100
        ? "w-full"
        : progress >= 75
        ? "w-3/4"
        : progress >= 50
        ? "w-1/2"
        : progress >= 25
        ? "w-1/4"
        : "w-0"
    }`}
  />;

  return (
    <div className="main-content">
      <div className="page-content">
        <div className="container-fluid mt-2">
          <div className="flex gap-2 mb-2 justify-end">
            <label
              htmlFor=""
              className="text-[15px]  rounded text-[#09b570]    p-1"
            >
              {" "}
              <i className="ri-time-line  text-[18px] "></i> Total Minutes Used:
              125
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
              className="my-4"
            >
              {currentTab.content}
            </motion.div>
          </AnimatePresence>
        </div>
        {/* Call Logs View Details */}
        <div
          className="offcanvas offcanvas-end"
          tabIndex={-1}
          id="offcanvasExample"
          aria-labelledby="offcanvasExampleLabel"
        >
          <div className="offcanvas-header py-2 bg-[#9c1510]">
            <h5
              className="offcanvas-title  text-white"
              id="offcanvasExampleLabel"
            >
              Kelvin Smith
            </h5>
            <button
              type="button"
              className="btn-close invert opacity-100 btn-close-view-call"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            />
          </div>
          <div className="offcanvas-body">
            <ul className="list-group callView">
              {[
                { label: "Caregiver Name", value: "Kelvin Smith" },
                { label: "Code", value: "78563" },
                { label: "Compliance Item", value: "CPR Certification" },
                { label: "Date", value: "10/10/2024 | 10:10 AM" },
                { label: "Duration", value: "2.45" },
                { label: "Status", value: "Completed" },
              ].map((item, index) => (
                <li
                  key={index}
                  className={`list-group-item ${
                    index % 2 === 0 ? "bg-white" : "bg-[#f8f8ff] "
                  }`}
                >
                  <strong>{item.label}:</strong> <span>{item.value}</span>
                </li>
              ))}
            </ul>
            <h5 className="mt-4 text-theme-grey mb-1">Recording</h5>
            {/* PAGE CONTENT */}
            <div className="player-page rounded-lg bg-primary p-3">
              <div className="player-box">
                <div className="audio-player flex items-center">
                  <audio
                    ref={audioRef}
                    src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
                  />
                  <div
                    className="player-button mr-4 cursor-pointer"
                    onClick={togglePlayPause}
                  >
                    <i
                      className={`ri-${
                        isPlaying ? "pause" : "play"
                      }-fill text-[18px] text-white`}
                    />
                  </div>
                  <div className="bg-gray-800 flex-1 rounded overflow-hidden mr-4">
                    <div
                      className={`current bg-yellow-600 h-2 ${
                        progress >= 100
                          ? "w-full"
                          : progress >= 75
                          ? "w-3/4"
                          : progress >= 50
                          ? "w-1/2"
                          : progress >= 25
                          ? "w-1/4"
                          : "w-0"
                      }`}
                    />
                  </div>
                  <div className="time text-white text-sm">
                    <span>{formatTime(currentTime)}</span> /{" "}
                    <span>{formatTime(duration)}</span>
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
                  <div className="call-transcript-block border-[1px] px-3 py-2 mb-3 rounded-lg bg-[#fbfbff]">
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
                  <div className="call-transcript-block border-[1px] px-3 py-2 mb-3 rounded-lg bg-[#fbfbff]">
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
                  <div className="call-transcript-block border-[1px] px-3 py-2 mb-3 rounded-lg bg-[#fbfbff]">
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
                  <div className="call-transcript-block border-[1px] px-3 py-2 mb-3 rounded-lg bg-[#fbfbff]">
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
                  <div className="call-transcript-block border-[1px] px-3 py-2 mb-3 rounded-lg bg-[#fbfbff]">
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
                  <div className="call-transcript-block border-[1px] px-3 py-2 mb-3 rounded-lg bg-[#fbfbff]">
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
                  <div className="call-transcript-block border-[1px] px-3 py-2 mb-3 rounded-lg bg-[#fbfbff]">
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

        {/* {Call Configuration} */}

        <div
          className="offcanvas offcanvas-end"
          tabIndex={-1}
          id="offcanvasCallConfiguaration"
          aria-labelledby="offcanvasCallConfiguarationLabel"
        >
          <div className="offcanvas-header py-2 bg-[#9c1510] call-view-title">
            <h5
              className="offcanvas-title text-white"
              id="offcanvasCallConfiguarationLabel"
            >
              Call Configuration
            </h5>
            <button
              type="button"
              className="btn-close opacity-100 invert btn-close-view-call"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            />
          </div>
          <div className="offcanvas-body">
            <div
              className="accordion accordion-flush accordionSettings"
              id="accordionFlushExample"
            >
              <div className="accordion-item shadow-lg">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button py-3"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapseOne"
                    aria-expanded="true"
                    aria-controls="flush-collapseOne"
                  >
                    Call Schedule Settings
                  </button>
                </h2>
                <div
                  id="flush-collapseOne"
                  className="accordion-collapse visible collapse show"
                  data-bs-parent="#accordionFlushExample"
                
                >
                  <div className="accordion-body">
                    <div className="row">
                      <div className="col-6 mb-2">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          Start Call Time
                        </label>
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option selected>Select</option>
                          <option value={1}>9:00 AM</option>
                          <option value={2}>10:00 AMN</option>
                          <option value={2}>11:00 AMN</option>
                          <option value={2}>12:00 AMN</option>
                        </select>
                      </div>
                      <div className="col-6 mb-2">
                        <label htmlFor="basiInput" className="form-label mb-0">
                          End Call Time
                        </label>
                        <select
                          className="form-select form-select-sm"
                          aria-label="Default select example"
                        >
                          <option selected>Select</option>
                          <option value={1}>9:00 AM</option>
                          <option value={2}>10:00 AMN</option>
                          <option value={2}>11:00 AMN</option>
                          <option value={2}>12:00 AMN</option>
                        </select>
                      </div>
                      <div className="col-12 mb-2">
                        <label htmlFor="deadline" className="form-label mb-0">
                          Days Before Deadline
                        </label>
                        <input
                          id="deadline"
                          type="Number"
                          className="form-control form-control-sm"
                          name
                          placeholder={5}
                        />
                      </div>
                      <div className="col-12 mb-2">
                        <label htmlFor="attempts" className="form-label mb-0">
                          Retry Attempts
                        </label>
                        <input
                          id="attempts"
                          type="Number"
                          className="form-control form-control-sm"
                          placeholder={12}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="accordion-item mt-3 shadow-lg">
                <h2 className="accordion-header">
                  <button
                    className="accordion-button collapsed py-3"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#flush-collapseTwo"
                    aria-expanded="false"
                    aria-controls="flush-collapseTwo"
                  >
                    Call Script Template
                  </button>
                </h2>
                <div
                  id="flush-collapseTwo"
                  className="accordion-collapse visible collapse"
                  data-bs-parent="#accordionFlushExample"
                >
                  <div className="accordion-body">
                    <label htmlFor="scriptTemplate" className="form-label">
                      Script Template
                    </label>
                    <textarea
                      className="form-control"
                      id="scriptTemplate"
                      rows={5}
                      placeholder="Hi {caregiver_name}, this is a call from AI Agent of Home Care. I'm following up because your {compliance_item} is due on {due_date}, and we haven't received it yet. Please email it to the office as soon as possible. Would you like me to send you a link with the information so you don't forget?"
                      defaultValue={""}
                    />
                    <label htmlFor="smsTemplate" className="form-label mt-4">
                      SMS Template
                    </label>
                    <textarea
                      className="form-control"
                      id="smsTemplate"
                      rows={5}
                      placeholder="{caregiver_name}, your {compliance_item} is due {due_date}. Please submit it to the office at xx@aiagent.com. Thank you."
                      defaultValue={""}
                    />
                  </div>
                </div>
              </div>
              {/* <div className="accordion-item shadow-lg mt-3 rounded">
                          <h2 className="accordion-header">
                          <button className="accordion-button collapsed py-3" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseThree" aria-expanded="false" aria-controls="flush-collapseThree">
                              System Configuration
                          </button>
                          </h2>
                          <div id="flush-collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
                          <div className="accordion-body">
                              <div className="mb-3">
                                  <label for="email" className="form-label">Office Email</label>
                                  <input type="text" className="form-control" id="email" placeholder="compliance@crowncareny.com">
                              </div>
                              <div className="mb-3">
                                  <label for="number" className="form-label">System Phone Number</label>
                                  <input type="text" className="form-control" id="number" placeholder="+1 (555) 123-4567">
                              </div>
                          </div>
                          </div>
                      </div> */}
            </div>
          </div>
        </div>
      </div>
      {/* end main content*/}
    </div>
  );
}
