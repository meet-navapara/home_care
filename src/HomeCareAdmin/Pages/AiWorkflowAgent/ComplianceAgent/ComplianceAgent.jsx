import React, { useEffect, useRef, useState } from "react";
import Dashboard from "./Dashboard/Dashboard";
import { motion, AnimatePresence } from "framer-motion";
import CallLogs from "./CallLogs/CallLogs";
import Messages from "./Messages/Messages";
import CallConfiguration from "./CallConfiguration/CallConfiguration";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { GetTotalMinutes } from "../../../../Redux/Thunks/Admin/AIWorkFlowAgentThunks";

export default function ComplianceAgent() {
  const tabs = [
    {
      id: "dashboard",
      title: "Dashboard",
      content: <Dashboard />,
    },
    {
      id: "call-logs",
      title: "Call Logs",
      content: <CallLogs />,
    },
    {
      id: "message-logs",
      title: "Messaging Logs",
      content: <Messages />,
    },
    {
      id: "call-configuration",
      title: "Call Configuration",
      content: <CallConfiguration />,
    },
  ];

  const dispatch = useDispatch();

  const [searchParams, setSearchParams] = useSearchParams();

  const toatalMinutes = useSelector(
    (state) => state?.aiWorkflowAgent?.get_total_minutes
  );

  // Initialize activeTab from URL query parameter 'tab' or default to 'tab1'
  const initialTab = searchParams.get("tab") || tabs[0].id;
  const [activeTab, setActiveTab] = useState(initialTab);

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs;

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

  // Update tab state and URL query param on tab change
  const onTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  const getTotalMinutesFunc = () => {
    dispatch(GetTotalMinutes());
  };

  useEffect(() => {
    getTotalMinutesFunc();
  }, [activeTab]);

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
              <i className="ri-time-line  text-[18px] "></i> Total Minutes Used:{"  "}
              {toatalMinutes?.UsedMinutes||0}%
            </label>
            <label
              htmlFor=""
              className="text-[15px]  rounded text-[#0a91d5]   p-1"
            >
              {" "}
              <i className="ri-hourglass-line text-[18px]"></i> Total Minutes
              Left: {toatalMinutes?.LeftMinutes||0}%
            </label>
          </div>

          <div className="flex space-x-4 border-b border-gray-200 border-2 mb-2 border-[#cecece] rounded">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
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
      </div>

      {/* end main content*/}
    </div>
  );
}
