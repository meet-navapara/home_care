import React, { useEffect, useState } from "react";
import MessagingDetails from "./MessagingDetails/MessagingDetails";
import SMTPDetails from "./SMTPDetails/SMTPDetails";
import HomeCareManagement from "./HomeCareManagement/HomeCareManagement";
import OtherAPI from "./OtherAPI/OtherAPI";
import Permissions from "./Permissions/Permissions";

import { useParams } from "react-router-dom";
import {
  agencyModuleList,
  getCustomTabs,
  getCustomTabsPermission,
} from "../../../../../Redux/Thunks/EditAgencyThunks/AgencyMaintainThunks/UserModulesThunks";
import { useDispatch, useSelector } from "react-redux";
import Ai_Compliance from "./Ai_Compliance/Ai_Compliance";
import { get } from "jquery";

export default function AgencyMaintain({ agencyData }) {
  const { id } = useParams();

  const { moduleList } = useSelector((state) => state.AgencyTab); 

  const customTabsData = useSelector((state) => state?.AgencyTab?.customTabs); 
  const customTabsPermissionData = useSelector(
    (state) => state?.AgencyTab?.customTabsPermission
  ); 
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("message-tab");
  const [showAiTab, setShowAiTab] = useState(false);

  useEffect(() => {
    if (moduleList && moduleList.length > 0) {
      const aiEnabled = moduleList.some(
        (mod) =>
          mod.ModuleName === "AI Workflow Agent - main" && mod.checked === true
      ); 
      setShowAiTab(aiEnabled);
    }
  }, [moduleList]);

  const getModulesList = async () => {
    dispatch(agencyModuleList(id));
  };

  useEffect(() => {
    getModulesList();
  }, []);

  const getCustomTabsData = async () => {
    dispatch(getCustomTabs(id));
  };

  useEffect(() => {
    getCustomTabsData();
  }, []);

  const handleCustomTabPermission = (permissionId) => {
    const data = { id, permissionId };
    dispatch(getCustomTabsPermission(data));
  };

  // useEffect(() => {
  //   handleCustomTabPermission();
  // },[])
  return (
    <>
      <ul
        className="nav nav-tabs add-agency-tab border-0 mt-4"
        id="myTab"
        role="tablist"
      >
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${
              activeTab === "message-tab" ? "active" : ""
            }`}
            onClick={() => setActiveTab("message-tab")}
          >
            <i className="ri-message-fill me-1" /> Messaging Details
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${activeTab === "smtp-tab" ? "active" : ""}`}
            onClick={() => setActiveTab("smtp-tab")}
          >
            <i className="ri-profile-fill me-1" /> SMTP Details
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${
              activeTab === "homecare-tab" ? "active" : ""
            }`}
            onClick={() => setActiveTab("homecare-tab")}
          >
            <i className="ri-home-fill me-1" /> Home Care Management Software
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${
              activeTab === "otherApi-tab" ? "active" : ""
            }`}
            onClick={() => setActiveTab("otherApi-tab")}
          >
            <i className="ri-git-repository-private-fill me-1" /> Other API
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            className={`nav-link ${
              activeTab === "permission-tab" ? "active" : ""
            }`}
            onClick={() => setActiveTab("permission-tab")}
          >
            <i className="ri-git-repository-private-fill me-1" /> Permissions
          </button>
        </li>
        {customTabsData?.map((item) => (
          <li className="nav-item" role="presentation">
            <button
              className={`nav-link ${
                activeTab === item.SystemModule_Id ? "active" : ""  
              }`}
              onClick={() => {
                setActiveTab(item.SystemModule_Id);
                handleCustomTabPermission(item.SystemModule_Id);
              }}
            >
              <i className="ri-shield-check-fill me-1" />
              {item.SystemModule_ModuleName}
            </button>
          </li>
        ))}
        {showAiTab && (
          <li className="nav-item" role="presentation">
            <button
              className={`nav-link ${activeTab === "ai-tab" ? "active" : ""}`}
              onClick={() => setActiveTab("ai-tab")}
            >
              <i className="ri-shield-check-fill me-1" /> AI Workflow Agent
            </button>
          </li>
        )}
      </ul>
      {/* Tabs Content (Load Only When Clicked) */}
      {activeTab === "message-tab" && (
        <MessagingDetails modulesList={moduleList} activeTab={activeTab} />
      )}
      {activeTab === "smtp-tab" && (
        <SMTPDetails modulesList={moduleList} activeTab={activeTab} />
      )}
      {activeTab === "homecare-tab" && (
        <HomeCareManagement
          modulesList={moduleList}
          agencyData={agencyData}
          activeTab={activeTab}
        />
      )}
      {activeTab === "otherApi-tab" && <OtherAPI activeTab={activeTab} />}
      {activeTab === "permission-tab" && (
        <Permissions
          getModulesList={getModulesList}
          activeTab={activeTab}
          setShowAiTab={setShowAiTab}
          getCustomTabsData={getCustomTabsData}
        />
      )}
      {activeTab === customTabsData?.[0]?.SystemModule_Id && (
        <Ai_Compliance
          data={customTabsPermissionData}
          handleCustomTabPermission={handleCustomTabPermission}
          customTabsData={customTabsData}
        />
      )}
    </>
  );
}
